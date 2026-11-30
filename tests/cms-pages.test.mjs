import test from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { migrate,createOwner,authenticate,getSession } from '../lib/cms/database.ts'
import { migrateCatalog,changePublication } from '../lib/cms/catalog-db.ts'
import { migrateMedia,changeDraftMedia,productMedia,readMedia } from '../lib/cms/media-db.ts'
import { migratePages,getManagedPage,getPublishedPage,changePage } from '../lib/cms/pages-db.ts'
import { emptyPage,validatePageContent,MANAGED_PAGES } from '../lib/page-content.ts'
const product={slug:'berbere',name:'Berbere',category:'Spice blends',descriptor:'Example',note:'Example details',color:'#aabbcc',supportedUnits:['kg'],status:'published'}
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAIAAABxZ0isAAAAFElEQVR4nGPc6aHAgA0wYRWlkwQAq8cBLc5PKfcAAAAASUVORK5CYII=','base64')
const block=(overrides={})=>({id:'text-1',type:'text',heading:'Title',body:'Description',mediaId:'',buttonLabel:'',href:'',enabled:true,...overrides})
function fixture(run){
  const db=new DatabaseSync(':memory:');db.exec('PRAGMA foreign_keys=ON')
  try{
    migrate(db);migrateCatalog(db,[product]);migrateMedia(db);createOwner(db,'owner@example.test','test-password-123456789')
    const token=authenticate(db,'owner@example.test','test-password-123456789',100),owner=getSession(db,token,101)
    run(db,owner,token)
  }finally{db.close()}
}
test('typed page content rejects invalid blocks, unsafe links, duplicate IDs and excessive lengths',()=>{
  const page={...emptyPage(),heading:'  New heading  ',blocks:[block()]}
  assert.equal(validatePageContent(page).heading,'New heading')
  for(const invalid of [null,{...page,heading:'',accent:'Accent'},{...page,blocks:[block(),block()]},{...page,blocks:[block({type:'cta',href:'javascript:alert(1)',buttonLabel:'Click'})]},{...page,blocks:[block({type:'html'})]},{...page,blocks:[block({body:'x'.repeat(1201)})]},{...page,blocks:[block({enabled:'yes'})]}])assert.equal(validatePageContent(invalid),null)
})
test('v4 upgrade preserves media, products and sessions; page draft and live revisions are separate',()=>fixture((db,owner,token)=>{
  assert.equal(changeDraftMedia(db,owner,{slug:'berbere',revision:1,kind:'image',label:'Photo',bytes:png}),true)
  const [asset]=productMedia(db,'berbere',false)
  migratePages(db);migratePages(db);migrateCatalog(db,[product]);migrateMedia(db);migrate(db)
  assert.equal(db.prepare('PRAGMA user_version').get().user_version,4)
  assert.equal(getSession(db,token,102).id,owner.id)
  assert.equal(productMedia(db,'berbere',false)[0].id,asset.id)
  assert.equal(db.prepare('SELECT count(*) AS n FROM page_drafts').get().n,MANAGED_PAGES.length)
  const page={...emptyPage(),heading:'New home',blocks:[block(),block({id:'image-1',type:'image',mediaId:asset.id})]}
  assert.equal(changePage(db,owner,'home',1,'save',page),true)
  assert.equal(changePage(db,owner,'home',1,'publish'),false)
  assert.equal(getPublishedPage(db,'home'),null)
  assert.equal(readMedia(db,asset.id,asset.ext,false),undefined)
  assert.equal(changePage(db,owner,'home',2,'publish'),true)
  assert.equal(getPublishedPage(db,'home').content.heading,'New home')
  assert.ok(readMedia(db,asset.id,asset.ext,false))
  const hidden={...page,heading:'Updated',blocks:[{...page.blocks[1],enabled:false},page.blocks[0]]}
  assert.equal(changePage(db,owner,'home',2,'save',hidden),true)
  assert.equal(getPublishedPage(db,'home').content.heading,'New home')
  assert.equal(changePage(db,owner,'home',3,'publish'),true)
  assert.equal(getPublishedPage(db,'home').content.blocks[0].id,'image-1')
  assert.equal(readMedia(db,asset.id,asset.ext,false),undefined)
  assert.equal(changePublication(db,owner,'berbere',2,'publish'),true)
  assert.ok(readMedia(db,asset.id,asset.ext,false))
  assert.equal(changePage(db,owner,'home',3,'reset-live'),true)
  assert.equal(getPublishedPage(db,'home'),null)
  assert.equal(getManagedPage(db,'home').content.heading,'Updated')
  assert.ok(readMedia(db,asset.id,asset.ext,false))
}))
test('editor may save but not publish; missing or wrong media rejected',()=>fixture((db,owner)=>{
  migratePages(db)
  db.prepare("INSERT INTO users(email,password_hash,role) VALUES(?,?,'editor')").run('editor@example.test','unused')
  const editor={id:Number(db.prepare("SELECT id FROM users WHERE role='editor'").get().id),email:'editor@example.test',role:'editor'}
  assert.equal(changePage(db,editor,'about',1,'save',{...emptyPage(),heading:'New about'}),true)
  assert.equal(changePage(db,editor,'about',2,'publish'),false)
  assert.equal(changePage(db,owner,'about',2,'publish'),true)
  assert.equal(changePage(db,editor,'about',2,'reset-live'),false)
  assert.equal(changePage(db,owner,'unknown',1,'save',emptyPage()),false)
  assert.equal(changePage(db,owner,'about',2,'save',{...emptyPage(),blocks:[block({type:'image',mediaId:'a'.repeat(36)})]}),false)
  assert.equal(changeDraftMedia(db,owner,{slug:'berbere',revision:1,kind:'image',label:'Photo',bytes:png}),true)
  const [asset]=productMedia(db,'berbere',false)
  assert.equal(changePage(db,owner,'about',2,'save',{...emptyPage(),blocks:[block({type:'video',mediaId:asset.id})]}),false)
  assert.equal(getManagedPage(db,'about').revision,2)
  assert.equal(Object.getPrototypeOf(getManagedPage(db,'about').content),Object.prototype)
}))
