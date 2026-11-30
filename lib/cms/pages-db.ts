import type { DatabaseSync } from 'node:sqlite'
import type { AdminUser } from './database.ts'
import { MANAGED_PAGES,emptyPage,isPageKey,validatePageContent,type PageKey,type PageContent } from '../page-content.ts'
import { listMedia,type StoredMedia } from './media-db.ts'
export type ManagedPage={key:PageKey;revision:number;publishedRevision:number|null;content:PageContent}
export type PublicPage={content:PageContent;media:StoredMedia[]}
export function migratePages(db:DatabaseSync){
  const version=()=>Number(db.prepare('PRAGMA user_version').get()?.user_version)
  if(version()===4)return
  db.exec('BEGIN IMMEDIATE')
  try{
    if(version()===3){
      db.exec(`CREATE TABLE page_drafts(page_key TEXT PRIMARY KEY,content TEXT NOT NULL,revision INTEGER NOT NULL DEFAULT 1 CHECK(revision>0),updated_at INTEGER NOT NULL);
        CREATE TABLE published_pages(page_key TEXT PRIMARY KEY REFERENCES page_drafts(page_key),content TEXT NOT NULL,revision INTEGER NOT NULL,published_at INTEGER NOT NULL);
        CREATE TABLE page_live_media(page_key TEXT NOT NULL REFERENCES published_pages(page_key) ON DELETE CASCADE,media_id TEXT NOT NULL REFERENCES cms_media(id),PRIMARY KEY(page_key,media_id));
        PRAGMA user_version=4;`)
      const insert=db.prepare('INSERT INTO page_drafts(page_key,content,updated_at) VALUES(?,?,?)')
      for(const [key] of MANAGED_PAGES)insert.run(key,JSON.stringify(emptyPage()),Date.now())
    }else if(version()!==4)throw new Error('Unexpected page schema version')
    db.exec('COMMIT')
  }catch(error){db.exec('ROLLBACK');throw error}
}
function decode(raw:unknown):PageContent{
  const result=validatePageContent(JSON.parse(String(raw)))
  if(!result)throw new Error('Invalid stored page content')
  return result
}
export function getManagedPage(db:DatabaseSync,key:PageKey):ManagedPage{
  const row=db.prepare('SELECT d.content,d.revision,p.revision AS live FROM page_drafts d LEFT JOIN published_pages p ON p.page_key=d.page_key WHERE d.page_key=?').get(key)
  if(!row)throw new Error('Page missing')
  return {key,content:decode(row.content),revision:Number(row.revision),publishedRevision:row.live===null?null:Number(row.live)}
}
export function getPublishedPage(db:DatabaseSync,key:PageKey):PublicPage|null{
  const row=db.prepare('SELECT content FROM published_pages WHERE page_key=?').get(key)
  if(!row)return null
  const content=decode(row.content)
  const ids=new Set(content.blocks.filter(b=>b.enabled&&b.mediaId).map(b=>b.mediaId))
  return {content,media:listMedia(db).filter(m=>ids.has(m.id))}
}
function allowed(db:DatabaseSync,actor:AdminUser,ownerOnly:boolean){
  const row=db.prepare('SELECT role FROM users WHERE id=? AND active=1').get(actor.id)
  return row?.role===actor.role&&(actor.role==='owner'||(!ownerOnly&&actor.role==='editor'))
}
function mediaValid(db:DatabaseSync,content:PageContent){
  return content.blocks.every(b=>!b.mediaId||!!db.prepare('SELECT id FROM cms_media WHERE id=? AND kind=?').get(b.mediaId,b.type))
}
function audit(db:DatabaseSync,actor:AdminUser,key:PageKey,action:string){
  db.prepare('INSERT INTO audit_log(actor_id,action,entity,created_at) VALUES(?,?,?,?)').run(actor.id,'page.'+action,key,Date.now())
}
export function changePage(db:DatabaseSync,actor:AdminUser,key:unknown,revision:number,action:string,input?:unknown):boolean{
  if(!isPageKey(key)||!Number.isSafeInteger(revision)||revision<1||!['save','publish','reset-live'].includes(action))return false
  const content=action==='save'?validatePageContent(input):null
  if(action==='save'&&!content)return false
  db.exec('BEGIN IMMEDIATE')
  try{
    const run=()=>{
      if(!allowed(db,actor,action!=='save'))return false
      const draft=getManagedPage(db,key)
      if(draft.revision!==revision)return false
      if(action==='save'&&content){
        if(!mediaValid(db,content))return false
        db.prepare('UPDATE page_drafts SET content=?,revision=revision+1,updated_at=? WHERE page_key=?').run(JSON.stringify(content),Date.now(),key)
      }else if(action==='publish'){
        if(!mediaValid(db,draft.content))return false
        db.prepare('INSERT INTO published_pages VALUES(?,?,?,?) ON CONFLICT(page_key) DO UPDATE SET content=excluded.content,revision=excluded.revision,published_at=excluded.published_at').run(key,JSON.stringify(draft.content),revision,Date.now())
        db.prepare('DELETE FROM page_live_media WHERE page_key=?').run(key)
        const add=db.prepare('INSERT OR IGNORE INTO page_live_media VALUES(?,?)')
        for(const b of draft.content.blocks)if(b.enabled&&b.mediaId)add.run(key,b.mediaId)
      }else if(action==='reset-live'){
        if(Number(db.prepare('DELETE FROM published_pages WHERE page_key=?').run(key).changes)!==1)return false
      }else return false
      audit(db,actor,key,action);return true
    }
    const ok=run();db.exec('COMMIT');return ok
  }catch(error){db.exec('ROLLBACK');throw error}
}
