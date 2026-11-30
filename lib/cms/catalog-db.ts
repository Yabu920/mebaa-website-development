import type { DatabaseSync } from 'node:sqlite'
import type { AdminUser, ProductDraft } from './database.ts'
import type { Product } from '../content.ts'
import { asProductImage, copyPublishedMedia, mediaPath, productMedia } from './media-db.ts'

export const MANAGED_CATEGORIES = ['Spice blends','Flours & pulses','Herbs','Spices'] as const
export type ManagedDraft = ProductDraft & { archived: number; published_revision: number|null }
type DraftFields = { name:string; category:string; descriptor:string; note:string }
type DraftInput = DraftFields & { slug:string; revision:number }
type Snapshot = DraftFields & { slug:string; revision:number }
const slugValid = (slug:string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length<=80
function normalize(input:DraftFields):DraftFields|null {
  const name=input.name.trim(),category=input.category.trim(),descriptor=input.descriptor.trim(),note=input.note.trim()
  if(!name||name.length>120||!MANAGED_CATEGORIES.some(value=>value===category)||!descriptor||descriptor.length>240||!note||note.length>3000)return null
  return {name,category,descriptor,note}
}
function transaction<T>(db:DatabaseSync, fn:()=>T):T {
  db.exec('BEGIN IMMEDIATE')
  try{const result=fn();db.exec('COMMIT');return result}catch(error){db.exec('ROLLBACK');throw error}
}
function audit(db:DatabaseSync,actor:AdminUser,action:string,slug:string) {
  db.prepare('INSERT INTO audit_log(actor_id,action,entity,created_at) VALUES(?,?,?,?)').run(actor.id,action,slug,Date.now())
}
function allowed(db:DatabaseSync,actor:AdminUser,ownerOnly=false) {
  const row=db.prepare('SELECT role FROM users WHERE id=? AND active=1').get(actor.id)
  return row?.role===actor.role && (actor.role==='owner'||(!ownerOnly&&actor.role==='editor'))
}

// Upgrade existing development DB in place; never publish existing edited drafts implicitly.
export function migrateCatalog(db:DatabaseSync, baseline:readonly Product[]) {
  const version=Number(db.prepare('PRAGMA user_version').get()?.user_version)
  if(version===2||version===3||version===4)return
  transaction(db,()=>{
    const current=Number(db.prepare('PRAGMA user_version').get()?.user_version)
    if(current===2||current===3||current===4)return
    if(current!==1)throw new Error('Expected CMS schema v1')
    db.exec(`ALTER TABLE product_drafts ADD COLUMN archived INTEGER NOT NULL DEFAULT 0 CHECK(archived IN (0,1));
      CREATE TABLE published_products (
        slug TEXT PRIMARY KEY REFERENCES product_drafts(slug) ON DELETE RESTRICT,
        name TEXT NOT NULL,category TEXT NOT NULL,descriptor TEXT NOT NULL,note TEXT NOT NULL,
        revision INTEGER NOT NULL CHECK(revision>0),published_at INTEGER NOT NULL
      );`)
    const draft=db.prepare('INSERT OR IGNORE INTO product_drafts(slug,name,category,descriptor,note,source_status,updated_at) VALUES(?,?,?,?,?,?,?)')
    const snapshot=db.prepare('INSERT INTO published_products(slug,name,category,descriptor,note,revision,published_at) VALUES(?,?,?,?,?,1,?)')
    for(const p of baseline){
      draft.run(p.slug,p.name,p.category,p.descriptor,p.note,p.status,Date.now())
      if(p.status==='published')snapshot.run(p.slug,p.name,p.category,p.descriptor,p.note,Date.now())
    }
    db.exec('PRAGMA user_version=2')
  })
}

export function listManagedProducts(db:DatabaseSync):ManagedDraft[]{
  return db.prepare('SELECT d.*, p.revision AS published_revision FROM product_drafts d LEFT JOIN published_products p ON p.slug=d.slug ORDER BY d.archived,d.name').all() as unknown as ManagedDraft[]
}

export function readPublishedCatalog(db:DatabaseSync,baseline:readonly Product[]):Product[]{
  const snapshots=db.prepare('SELECT p.slug,p.name,p.category,p.descriptor,p.note,p.revision FROM published_products p JOIN product_drafts d ON d.slug=p.slug WHERE d.archived=0 ORDER BY p.rowid').all() as unknown as Snapshot[]
  const original=new Map(baseline.map(p=>[p.slug,p]))
  return snapshots.map(p=>{
    const base=original.get(p.slug)
    const media=productMedia(db,p.slug,true)
    const image=media.find(m=>m.kind==='image'),video=media.find(m=>m.kind==='video')
    return {...(base ?? {color:'#677c34',supportedUnits:['kg','lb','metric ton'] as Product['supportedUnits']}),slug:p.slug,name:p.name,category:p.category,descriptor:p.descriptor,note:p.note,status:'published',images:image?[asProductImage(image)]:base?.images,video:video?{src:mediaPath(video),title:video.label,mime:video.mime}:undefined}
  })
}

export function createProductDraft(db:DatabaseSync,actor:AdminUser,input:DraftFields & {slug:string}):boolean {
  const fields=normalize(input)
  if(!fields||!slugValid(input.slug))return false
  return transaction(db,()=>{
    if(!allowed(db,actor))return false
    const result=db.prepare("INSERT OR IGNORE INTO product_drafts(slug,name,category,descriptor,note,source_status,updated_at) VALUES(?,?,?,?,?,'draft',?)").run(input.slug,fields.name,fields.category,fields.descriptor,fields.note,Date.now())
    if(Number(result.changes)!==1)return false
    audit(db,actor,'product.draft.created',input.slug);return true
  })
}
export function saveProductDraft(db:DatabaseSync,actor:AdminUser,input:DraftInput):boolean {
  const fields=normalize(input)
  if(!fields||!slugValid(input.slug)||!Number.isSafeInteger(input.revision)||input.revision<1)return false
  return transaction(db,()=>{
    if(!allowed(db,actor))return false
    const result=db.prepare('UPDATE product_drafts SET name=?,category=?,descriptor=?,note=?,revision=revision+1,updated_at=? WHERE slug=? AND revision=? AND archived=0').run(fields.name,fields.category,fields.descriptor,fields.note,Date.now(),input.slug,input.revision)
    if(Number(result.changes)!==1)return false
    audit(db,actor,'product.draft.updated',input.slug);return true
  })
}
export type PublicationAction='publish'|'unpublish'|'archive'|'restore'
export function changePublication(db:DatabaseSync,actor:AdminUser,slug:string,revision:number,action:PublicationAction):boolean{
  if(!slugValid(slug)||!Number.isSafeInteger(revision)||revision<1||!['publish','unpublish','archive','restore'].includes(action))return false
  return transaction(db,()=>{
    if(!allowed(db,actor,true))return false
    const row=db.prepare('SELECT * FROM product_drafts WHERE slug=? AND revision=?').get(slug,revision) as unknown as ManagedDraft|undefined
    if(!row)return false
    const now=Date.now()
    if(action==='publish'){
      if(row.archived||!normalize(row))return false
      db.prepare('INSERT INTO published_products(slug,name,category,descriptor,note,revision,published_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(slug) DO UPDATE SET name=excluded.name,category=excluded.category,descriptor=excluded.descriptor,note=excluded.note,revision=excluded.revision,published_at=excluded.published_at').run(slug,row.name,row.category,row.descriptor,row.note,row.revision,now)
      copyPublishedMedia(db,slug)
    }else if(action==='unpublish'){
      if(row.archived||Number(db.prepare('DELETE FROM published_products WHERE slug=?').run(slug).changes)!==1)return false
    }else if(action==='archive'){
      if(row.archived)return false
      db.prepare('DELETE FROM published_products WHERE slug=?').run(slug)
      db.prepare('UPDATE product_drafts SET archived=1,revision=revision+1,updated_at=? WHERE slug=?').run(now,slug)
    }else{
      if(!row.archived)return false
      db.prepare('UPDATE product_drafts SET archived=0,revision=revision+1,updated_at=? WHERE slug=?').run(now,slug)
    }
    audit(db,actor,'product.'+action,slug);return true
  })
}
