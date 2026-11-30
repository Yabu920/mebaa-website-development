import test from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { migrate,createOwner,authenticate,getSession,revokeSession,seedDrafts,listDrafts,updateDraft,SESSION_SECONDS } from '../lib/cms/database.ts'
test('local schema, password, session expiry and revocation',()=>{
  const db=new DatabaseSync(':memory:');db.exec('PRAGMA foreign_keys=ON')
  try {
    migrate(db);migrate(db)
    createOwner(db,'owner@example.test','test-password-123456789')
    assert.throws(()=>createOwner(db,'second@example.test','test-password-123456789'))
    assert.equal(authenticate(db,'owner@example.test','incorrect',100),null)
    const token=authenticate(db,'owner@example.test','test-password-123456789',101)
    assert.ok(token);assert.equal(getSession(db,token,102).role,'owner')
    assert.equal(getSession(db,token,101+SESSION_SECONDS),null)
    revokeSession(db,token);assert.equal(getSession(db,token,102),null)
    assert.notEqual(db.prepare('SELECT password_hash FROM users').get().password_hash,'test-password-123456789')
  }finally{db.close()}
})
test('draft edits persist and reject stale revisions without changing public records',()=>{
  const db=new DatabaseSync(':memory:');db.exec('PRAGMA foreign_keys=ON')
  try {
    migrate(db);createOwner(db,'owner@example.test','test-password-123456789')
    const user=getSession(db,authenticate(db,'owner@example.test','test-password-123456789',100),101)
    const original={slug:'berbere',name:'Berbere',category:'Spice blends',descriptor:'Original',note:'Original detail',status:'published'}
    seedDrafts(db,[original]);const input={slug:'berbere',revision:1,name:'New draft',descriptor:'Edited',note:'Edited detail'}
    assert.equal(updateDraft(db,user,input),true)
    assert.equal(updateDraft(db,user,input),false)
    seedDrafts(db,[original]);assert.equal(listDrafts(db)[0].name,'New draft')
    assert.equal(listDrafts(db)[0].revision,2)
    assert.equal(db.prepare('SELECT count(*) AS count FROM audit_log').get().count,1)
    assert.equal(original.name,'Berbere')
  }finally{db.close()}
})
test('login throttle persists until window expiry',()=>{
  const db=new DatabaseSync(':memory:')
  try {
    migrate(db);createOwner(db,'owner@example.test','test-password-123456789')
    for(let i=0;i<5;i++)assert.equal(authenticate(db,'owner@example.test','wrong',100+i),null)
    assert.equal(authenticate(db,'owner@example.test','test-password-123456789',110),null)
    assert.ok(authenticate(db,'owner@example.test','test-password-123456789',1001))
  }finally{db.close()}
})
