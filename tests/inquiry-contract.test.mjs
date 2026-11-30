import test from 'node:test'
import assert from 'node:assert/strict'
import { validateBrief, formatBuyerBrief, validateContact, emptyContact } from '../lib/inquiry-contract.ts'
const details={...emptyContact,name:'Test Buyer',email:'buyer@example.test',destination:'Canada',inquiryType:'partnership',message:'Interested in bulk orders.'}
const buyer={name:'Test Buyer',company:'Test Company',email:'buyer@example.test',phone:'+1 202 555 0100',businessType:'Importer',destination:'Canada',shippingPreferences:'',additionalRequirements:''}
const item={slug:'berbere',quantity:2.5,unit:'kg',packaging:'To be discussed'}
test('contact brief validates required fields, formats and length limits',()=>{
  assert.deepEqual(validateContact(details),{})
  assert.ok(validateContact({...details,inquiryType:'unknown'}).inquiryType)
  assert.ok(validateContact({...details,message:' '.repeat(20)}).message)
  assert.ok(validateContact({...details,message:'x'.repeat(3001)}).message)
  assert.ok(validateContact({...details,phone:'+()---'}).phone)
  assert.ok(validateContact({...details,email:'wrong'}).email)
})
test('untrusted brief input rejects malformed, empty, duplicate or unsupported records',()=>{
  for(const input of [null,{},[],{version:2,kind:'contact',details},{version:1,kind:'contact',details:{...details,name:7}},{version:1,kind:'rfq',buyer,items:[]},{version:1,kind:'rfq',buyer,items:[item,item]},{version:1,kind:'rfq',buyer,items:Array(100).fill(item)},{version:1,kind:'rfq',buyer,items:[item,{...item,slug:'unknown'}]},{version:1,kind:'rfq',buyer:{...buyer,businessType:'unknown'},items:[item]},{version:1,kind:'rfq',buyer,items:[{...item,quantity:Infinity}]}])assert.equal(validateBrief(input).ok,false)
})
test('valid contact and RFQ drafts are normalized, stripped of unknown fields and explicitly not submitted',()=>{
  const contact=validateBrief({version:1,kind:'contact',details:{...details,name:' Test Buyer ',secret:'do not include'}})
  assert.ok(contact.ok)
  assert.equal(contact.value.details.name,'Test Buyer')
  assert.equal('secret' in contact.value.details,false)
  assert.match(formatBuyerBrief(contact.value),/Business partnership/)
  assert.match(formatBuyerBrief(contact.value),/Not submitted/)
  const rfq=validateBrief({version:1,kind:'rfq',buyer,items:[item]})
  assert.ok(rfq.ok)
  assert.match(formatBuyerBrief(rfq.value),/Berbere: 2.5 kg/)
  assert.match(formatBuyerBrief(rfq.value),/buyer@example.test/)
  assert.match(formatBuyerBrief(rfq.value),/not an order, quote or confirmation/)
})
