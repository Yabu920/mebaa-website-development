import type { DatabaseSync } from 'node:sqlite'
import { randomUUID } from 'node:crypto'
import type { AdminUser } from './database.ts'
import type { ProductImage } from '../content.ts'

export const IMAGE_LIMIT=8*1024*1024
export const VIDEO_LIMIT=20*1024*1024
export const LIBRARY_LIMIT=150*1024*1024
export type MediaKind='image'|'video'
type MediaFormat={kind:MediaKind;mime:string;ext:string;width:number;height:number}
export type StoredMedia=MediaFormat & {id:string;label:string;size:number}
const version=(db:DatabaseSync)=>Number(db.prepare('PRAGMA user_version').get()?.user_version)
export const hasMediaSchema=(db:DatabaseSync)=>version(db)>=3
export function migrateMedia(db:DatabaseSync){
  if(version(db)===3||version(db)===4)return
  db.exec('BEGIN IMMEDIATE')
  try{
    if(version(db)===2){
      db.exec(`CREATE TABLE cms_media(id TEXT PRIMARY KEY,kind TEXT NOT NULL CHECK(kind IN ('image','video')),mime TEXT NOT NULL,ext TEXT NOT NULL,width INTEGER NOT NULL,height INTEGER NOT NULL,label TEXT NOT NULL,size INTEGER NOT NULL,bytes BLOB NOT NULL,created_at INTEGER NOT NULL);
        CREATE TABLE draft_media(slug TEXT NOT NULL REFERENCES product_drafts(slug),kind TEXT NOT NULL CHECK(kind IN ('image','video')),media_id TEXT NOT NULL REFERENCES cms_media(id),PRIMARY KEY(slug,kind));
        CREATE TABLE live_media(slug TEXT NOT NULL REFERENCES published_products(slug) ON DELETE CASCADE,kind TEXT NOT NULL CHECK(kind IN ('image','video')),media_id TEXT NOT NULL REFERENCES cms_media(id),PRIMARY KEY(slug,kind));
        PRAGMA user_version=3;`)
    }else if(version(db)!==3&&version(db)!==4)throw new Error('Unexpected media schema version')
    db.exec('COMMIT')
  }catch(error){db.exec('ROLLBACK');throw error}
}
const dimensions=(mime:string,ext:string,width:number,height:number):MediaFormat|null =>
  Number.isInteger(width)&&Number.isInteger(height)&&width>0&&height>0&&width<=8192&&height<=8192&&width*height<=24000000
    ?{kind:'image',mime,ext,width,height}:null
// Header checks and dimension limits; not a full decoder or malware scanner.
export function inspectMedia(input:Uint8Array):MediaFormat|null{
  const b=Buffer.from(input.buffer,input.byteOffset,input.byteLength)
  if(b.length<16||b.length>VIDEO_LIMIT)return null
  if(b.length<=IMAGE_LIMIT){
    if(b.length>=33&&b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))&&b.readUInt32BE(8)===13&&b.toString('ascii',12,16)==='IHDR'&&b.subarray(-12).equals(Buffer.from([0,0,0,0,73,69,78,68,174,66,96,130])))
      return dimensions('image/png','png',b.readUInt32BE(16),b.readUInt32BE(20))
    if(b[0]===255&&b[1]===216&&b[b.length-2]===255&&b[b.length-1]===217){
      let i=2
      while(i+4<b.length){
        if(b[i++]!==255)break
        while(i<b.length&&b[i]===255)i++
        const marker=b[i++]
        if(marker===0xda||marker===0xd9||i+2>b.length)break
        const length=b.readUInt16BE(i)
        if(length<2||i+length>b.length)break
        if([0xc0,0xc1,0xc2].includes(marker)&&length>=8)return dimensions('image/jpeg','jpg',b.readUInt16BE(i+5),b.readUInt16BE(i+3))
        i+=length
      }
      return null
    }
    if(b.length>=30&&b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP'&&b.readUInt32LE(4)+8===b.length){
      const chunk=b.toString('ascii',12,16)
      if(chunk==='VP8X')return dimensions('image/webp','webp',1+b.readUIntLE(24,3),1+b.readUIntLE(27,3))
      if(chunk==='VP8 '&&b[23]===157&&b[24]===1&&b[25]===42)return dimensions('image/webp','webp',b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383)
      if(chunk==='VP8L'&&b[20]===47){const bits=b.readUInt32LE(21);return dimensions('image/webp','webp',1+(bits&16383),1+((bits>>>14)&16383))}
    }
  }
  if(b.toString('ascii',4,8)==='ftyp'&&b.readUInt32BE(0)>=16&&b.readUInt32BE(0)<=b.length&&['isom','iso2','mp41','mp42','avc1','M4V '].includes(b.toString('ascii',8,12)))return {kind:'video',mime:'video/mp4',ext:'mp4',width:0,height:0}
  if(b.subarray(0,4).equals(Buffer.from([26,69,223,163]))&&b.subarray(0,4096).includes(Buffer.from([0x42,0x82,0x84,0x77,0x65,0x62,0x6d])))return {kind:'video',mime:'video/webm',ext:'webm',width:0,height:0}
  return null
}
const columns='m.id,m.kind,m.mime,m.ext,m.width,m.height,m.label,m.size'
// node:sqlite returns null-prototype rows. Project metadata into normal objects
// before passing it through the React Server Component boundary; never include BLOBs.
function toStoredMedia(row: Record<string, unknown>): StoredMedia {
  return {id:String(row.id),kind:row.kind as MediaKind,mime:String(row.mime),ext:String(row.ext),width:Number(row.width),height:Number(row.height),label:String(row.label),size:Number(row.size)}
}
export const mediaPath=(media:StoredMedia,preview=false)=>'/api/cms-media/'+media.id+'.'+media.ext+(preview?'?preview=1':'')
export function listMedia(db:DatabaseSync):StoredMedia[]{
  return db.prepare('SELECT '+columns+' FROM cms_media m ORDER BY created_at DESC').all().map(toStoredMedia)
}
export function productMedia(db:DatabaseSync,slug:string,live:boolean):StoredMedia[]{
  if(!hasMediaSchema(db))return []
  return db.prepare('SELECT '+columns+' FROM '+(live?'live_media':'draft_media')+' d JOIN cms_media m ON m.id=d.media_id WHERE d.slug=? ORDER BY m.kind').all(slug).map(toStoredMedia)
}
export function asProductImage(m:StoredMedia):ProductImage{
  return {kind:'product',src:mediaPath(m),source:'Owner-authorized local upload',license:'Website use authorized by uploader',ownershipOrCredit:'Supplied by MEBAA',storageLocation:'local',approvalStatus:'approved',alt:m.label,width:m.width,height:m.height,focalPoint:{x:50,y:50}}
}
export function copyPublishedMedia(db:DatabaseSync,slug:string){
  if(!hasMediaSchema(db))return
  db.prepare('DELETE FROM live_media WHERE slug=?').run(slug)
  db.prepare('INSERT INTO live_media SELECT slug,kind,media_id FROM draft_media WHERE slug=?').run(slug)
}
type MediaChange={slug:string;revision:number;kind:MediaKind;label:string;bytes?:Uint8Array;existingId?:string;remove?:boolean}
export function changeDraftMedia(db:DatabaseSync,actor:AdminUser,input:MediaChange):boolean{
  const label=input.label.trim(),format=input.bytes?inspectMedia(input.bytes):null
  if(!['image','video'].includes(input.kind)||!Number.isSafeInteger(input.revision)||input.revision<1||!Number.isSafeInteger(actor.id))return false
  if(input.bytes&&(!format||format.kind!==input.kind||!label||label.length>180))return false
  if(Number(Boolean(input.bytes))+Number(Boolean(input.existingId))+Number(Boolean(input.remove))!==1)return false
  db.exec('BEGIN IMMEDIATE')
  try{
    const user=db.prepare('SELECT role FROM users WHERE id=? AND active=1').get(actor.id)
    const draft=db.prepare('SELECT slug FROM product_drafts WHERE slug=? AND revision=? AND archived=0').get(input.slug,input.revision)
    if(!user||user.role!==actor.role||!['owner','editor'].includes(actor.role)||!draft){db.exec('ROLLBACK');return false}
    let id=input.existingId
    if(format&&input.bytes){
      const used=Number(db.prepare('SELECT COALESCE(SUM(size),0) AS total FROM cms_media').get()?.total)
      if(used+input.bytes.length>LIBRARY_LIMIT){db.exec('ROLLBACK');return false}
      id=randomUUID()
      db.prepare('INSERT INTO cms_media VALUES(?,?,?,?,?,?,?,?,?,?)').run(id,format.kind,format.mime,format.ext,format.width,format.height,label,input.bytes.length,input.bytes,Date.now())
    }
    if(input.remove){
      if(Number(db.prepare('DELETE FROM draft_media WHERE slug=? AND kind=?').run(input.slug,input.kind).changes)!==1){db.exec('ROLLBACK');return false}
    }else{
      if(!id||!db.prepare('SELECT id FROM cms_media WHERE id=? AND kind=?').get(id,input.kind)){db.exec('ROLLBACK');return false}
      db.prepare('INSERT INTO draft_media VALUES(?,?,?) ON CONFLICT(slug,kind) DO UPDATE SET media_id=excluded.media_id').run(input.slug,input.kind,id)
    }
    db.prepare('UPDATE product_drafts SET revision=revision+1,updated_at=? WHERE slug=?').run(Date.now(),input.slug)
    db.prepare('INSERT INTO audit_log(actor_id,action,entity,created_at) VALUES(?,?,?,?)').run(actor.id,'product.media.'+(input.remove?'removed':'attached'),input.slug,Date.now())
    db.exec('COMMIT');return true
  }catch(error){db.exec('ROLLBACK');throw error}
}
export function readMedia(db:DatabaseSync,id:string,ext:string,preview:boolean){
  if(!/^[a-f0-9-]{36}$/.test(id)||!['png','jpg','webp','mp4','webm'].includes(ext))return undefined
  const publicAccess='EXISTS(SELECT 1 FROM live_media l JOIN product_drafts d ON d.slug=l.slug WHERE l.media_id=m.id AND d.archived=0)'+(version(db)>=4?' OR EXISTS(SELECT 1 FROM page_live_media p WHERE p.media_id=m.id)':'')
  const row=db.prepare('SELECT '+columns+',m.bytes FROM cms_media m WHERE m.id=? AND m.ext=?'+(preview?'':' AND ('+publicAccess+')')).get(id,ext)
  return row as unknown as (StoredMedia & {bytes:Uint8Array})|undefined
}
export function parseRange(range:string|null,size:number):[number,number]|null{
  if(!range)return [0,size-1]
  const match=/^bytes=(\d*)-(\d*)$/.exec(range)
  if(!match||(!match[1]&&!match[2]))return null
  const start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]))
  const end=match[1]&&match[2]?Math.min(size-1,Number(match[2])):size-1
  return Number.isSafeInteger(start)&&Number.isSafeInteger(end)&&start>=0&&start<=end&&end<size?[start,end]:null
}
