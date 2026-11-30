import test from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { migrate,createOwner,authenticate,getSession } from '../lib/cms/database.ts'
import { migrateCatalog,readPublishedCatalog,changePublication,listManagedProducts } from '../lib/cms/catalog-db.ts'
import { migrateMedia,inspectMedia,changeDraftMedia,productMedia,readMedia,listMedia,parseRange } from '../lib/cms/media-db.ts'
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAIAAABxZ0isAAAAFElEQVR4nGPc6aHAgA0wYRWlkwQAq8cBLc5PKfcAAAAASUVORK5CYII=','base64')
const product={slug:'berbere',name:'Berbere',category:'Spice blends',descriptor:'Example',note:'Example details',color:'#aabbcc',supportedUnits:['kg'],status:'published'}
test('media format checks reject unsupported types and oversized dimensions',()=>{
  assert.deepEqual(inspectMedia(png),{kind:'image',mime:'image/png',ext:'png',width:8,height:6})
  const huge=Buffer.from(png);huge.writeUInt32BE(9000,16)
  assert.equal(inspectMedia(huge),null)
  assert.equal(inspectMedia(Buffer.from('<svg onload="alert(1)"></svg>')),null)
  assert.equal(inspectMedia(Buffer.alloc(21*1024*1024)),null)
})
test('v3 upgrade and media publication preserve drafts and gate public access',()=>{
  const db=new DatabaseSync(':memory:');db.exec('PRAGMA foreign_keys=ON')
  try{
    migrate(db);migrateCatalog(db,[product]);createOwner(db,'owner@example.test','test-password-123456789')
    const token=authenticate(db,'owner@example.test','test-password-123456789',100),owner=getSession(db,token,101)
    migrateMedia(db);migrateMedia(db);migrateCatalog(db,[product])
    assert.equal(db.prepare('PRAGMA user_version').get().user_version,3)
    assert.equal(getSession(db,token,102).id,owner.id)
    const input={slug:product.slug,revision:1,kind:'image',label:'Sample image',bytes:png}
    assert.equal(changeDraftMedia(db,owner,{...input,kind:'video'}),false)
    assert.equal(changeDraftMedia(db,owner,input),true)
    assert.equal(changeDraftMedia(db,owner,input),false)
    const [media]=productMedia(db,product.slug,false)
    assert.equal(listMedia(db).length,1)
    assert.equal(readMedia(db,media.id,media.ext,false),undefined)
    assert.deepEqual(Buffer.from(readMedia(db,media.id,media.ext,true).bytes),png)
    assert.equal(readPublishedCatalog(db,[product])[0].images,undefined)
    assert.equal(changePublication(db,owner,product.slug,2,'publish'),true)
    assert.ok(readMedia(db,media.id,media.ext,false))
    assert.equal(readPublishedCatalog(db,[product])[0].images[0].alt,'Sample image')
    assert.equal(changeDraftMedia(db,owner,{slug:product.slug,revision:2,kind:'image',label:'',remove:true}),true)
    assert.ok(readMedia(db,media.id,media.ext,false))
    assert.equal(changePublication(db,owner,product.slug,3,'publish'),true)
    assert.equal(readMedia(db,media.id,media.ext,false),undefined)
    assert.equal(changeDraftMedia(db,owner,{slug:product.slug,revision:3,kind:'image',label:'',existingId:media.id}),true)
    assert.equal(changePublication(db,owner,product.slug,4,'publish'),true)
    assert.equal(changePublication(db,owner,product.slug,4,'archive'),true)
    assert.equal(readMedia(db,media.id,media.ext,false),undefined)
    assert.equal(listManagedProducts(db)[0].archived,1)
    assert.equal(listMedia(db).length,1)
  }finally{db.close()}
})
test('single byte ranges handle video seeking and reject invalid ranges',()=>{
  assert.deepEqual(parseRange(null,100),[0,99])
  assert.deepEqual(parseRange('bytes=20-39',100),[20,39])
  assert.deepEqual(parseRange('bytes=90-',100),[90,99])
  assert.deepEqual(parseRange('bytes=-10',100),[90,99])
  assert.equal(parseRange('bytes=100-',100),null)
  assert.equal(parseRange('bytes=0-1,3-4',100),null)
})
