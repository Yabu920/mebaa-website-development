import test from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { migrate,createOwner,authenticate,getSession,seedDrafts,updateDraft } from '../lib/cms/database.ts'
import { migrateCatalog,listManagedProducts,readPublishedCatalog,createProductDraft,saveProductDraft,changePublication } from '../lib/cms/catalog-db.ts'
import { validateInquiryItems } from '../lib/inquiry-basket.ts'
const original={slug:'berbere',name:'Berbere',category:'Spice blends',descriptor:'Original',note:'Original details',color:'#b94b20',supportedUnits:['kg'],status:'published'}
const fresh={slug:'test-product',name:'Test product',category:'Spices',descriptor:'Test description',note:'Test details'}
function fixture(run){
  const db=new DatabaseSync(':memory:');db.exec('PRAGMA foreign_keys=ON')
  try{migrate(db);createOwner(db,'owner@example.test','test-password-123456789');seedDrafts(db,[original]);const token=authenticate(db,'owner@example.test','test-password-123456789',100);const owner=getSession(db,token,101);run(db,owner,token)}finally{db.close()}
}
test('v1 to v2 migration preserves owner, session and edited draft without publishing it',()=>fixture((db,owner,token)=>{
  assert.equal(updateDraft(db,owner,{...original,revision:1,name:'Premium-Berbere'}),true)
  migrateCatalog(db,[original]);migrateCatalog(db,[original])
  assert.equal(db.prepare('PRAGMA user_version').get().user_version,2)
  assert.equal(getSession(db,token,102).id,owner.id)
  const draft=listManagedProducts(db)[0]
  assert.equal(draft.name,'Premium-Berbere');assert.equal(draft.revision,2);assert.equal(draft.published_revision,1)
  assert.equal(readPublishedCatalog(db,[original])[0].name,'Berbere')
  assert.equal(changePublication(db,owner,'berbere',1,'publish'),false)
  assert.equal(changePublication(db,owner,'berbere',2,'publish'),true)
  assert.equal(readPublishedCatalog(db,[original])[0].name,'Premium-Berbere')
}))
test('add, save, publish, unpublish, archive and restore with draft isolation',()=>fixture((db,owner)=>{
  migrateCatalog(db,[original])
  assert.equal(createProductDraft(db,owner,{...fresh,category:'unknown'}),false)
  assert.equal(createProductDraft(db,owner,fresh),true);assert.equal(createProductDraft(db,owner,fresh),false)
  assert.equal(readPublishedCatalog(db,[original]).length,1)
  assert.equal(saveProductDraft(db,owner,{...fresh,revision:1,name:'Updated product'}),true)
  assert.equal(saveProductDraft(db,owner,{...fresh,revision:1}),false)
  assert.equal(changePublication(db,owner,fresh.slug,2,'publish'),true)
  assert.equal(readPublishedCatalog(db,[original]).find(p=>p.slug===fresh.slug).name,'Updated product')
  assert.equal(changePublication(db,owner,fresh.slug,2,'unpublish'),true)
  assert.equal(readPublishedCatalog(db,[original]).length,1)
  assert.equal(changePublication(db,owner,fresh.slug,2,'archive'),true)
  assert.equal(changePublication(db,owner,fresh.slug,3,'publish'),false)
  assert.equal(changePublication(db,owner,fresh.slug,3,'restore'),true)
  assert.equal(readPublishedCatalog(db,[original]).length,1)
  assert.equal(changePublication(db,owner,fresh.slug,4,'publish'),true)
  assert.equal(readPublishedCatalog(db,[original]).length,2)
}))
test('owner-only publication and buyer validation use published catalog',()=>fixture((db,owner)=>{
  migrateCatalog(db,[original])
  db.prepare("INSERT INTO users(email,password_hash,role) VALUES(?,?,'editor')").run('editor@example.test','unused')
  const editor={id:Number(db.prepare("SELECT id FROM users WHERE role='editor'").get().id),email:'editor@example.test',role:'editor'}
  assert.equal(createProductDraft(db,editor,fresh),true)
  assert.equal(changePublication(db,editor,fresh.slug,1,'publish'),false)
  const item={slug:fresh.slug,quantity:5,unit:'kg',packaging:'To be discussed'}
  assert.deepEqual(validateInquiryItems([item],readPublishedCatalog(db,[original])),[])
  assert.equal(changePublication(db,owner,fresh.slug,1,'publish'),true)
  assert.deepEqual(validateInquiryItems([item],readPublishedCatalog(db,[original])),[item])
  assert.equal(changePublication(db,owner,fresh.slug,1,'archive'),true)
  assert.deepEqual(validateInquiryItems([item],readPublishedCatalog(db,[original])),[])
}))
