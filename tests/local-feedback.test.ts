import {test} from 'node:test'
import assert from 'node:assert/strict'
import {listingFeedback,missingFromSearch,parseLocalFeedback,quickSuggestion} from '../lib/local-feedback'
import {closeFollowUp,dueFollowUp,noteContact,noteLeft} from '../lib/contact-follow-up'
import {safeReturnTo} from '../lib/auth-return'
import {POST as feedbackRoute} from '../app/api/listing-feedback/route'
import {POST as suggestRoute} from '../app/api/suggest-business/route'

const id='62c08daa-f23a-4b04-9b43-0042d9838837'
const answer={businessId:id,answer:'closed',test:true}
const suggestion={name:'Joe’s  Tacos ',city:'Tracy',service:'',test:true}
test('feedback accepts only a known answer and no private or extra fields',()=>{
  assert.deepEqual(listingFeedback(answer),answer)
  for(const bad of [null,[],{...answer,answer:'bad'},{...answer,businessId:'x'},{...answer,email:'a@b.test'},{businessId:id,answer:'closed'}])assert.equal(listingFeedback(bad),null)
})
test('suggestions are tidied, need a name and city, and refuse links and contact details',()=>{
  assert.equal(quickSuggestion(suggestion)?.name,'Joe’s Tacos')
  for(const name of ['7-Eleven','Studio 54 Hair','Route 1209 Diner'])assert.ok(quickSuggestion({...suggestion,name}),name)
  for(const bad of [{name:'x'},{city:'San Jose'},{service:'https://spam.test'},{service:'www.spam.test'},{service:'me@spam.test'},{service:'call (209) 555-0100'},{phone:'1'},{test:'no'}])assert.equal(quickSuggestion({...suggestion,...bad}),null,JSON.stringify(bad))
})
test('an empty search fills the matching box and never carries contact details over',()=>{
  assert.deepEqual(missingFromSearch('Taqueria Yvette'),{name:'Taqueria Yvette',service:''})
  assert.equal(missingFromSearch('anyone know a good vet for my cat').name,'')
  assert.deepEqual(missingFromSearch('209 555 0100','Plumbing'),{name:'',service:'Plumbing'})
  assert.deepEqual(missingFromSearch(''),{name:'',service:''})
})
test('both routes refuse other sites and bad input, and marked tests save nothing',async()=>{
  const realFetch=globalThis.fetch
  globalThis.fetch=async()=>{throw new Error('a marked test must not reach the database')}
  try {
    for(const [route,body] of [[feedbackRoute,answer],[suggestRoute,suggestion]] as const) {
      const req=(value:unknown,origin='https://www.moholocal.com')=>new Request('https://www.moholocal.com/api/x',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify(value)})
      assert.equal((await route(req(body,'https://evil.example'))).status,403)
      assert.equal((await route(req({...body,extra:1}))).status,400)
      assert.equal((await route(req(body))).status,204)
    }
  } finally {globalThis.fetch=realFetch}
})
test('the follow-up asks once, only after a real trip away and back',()=>{
  const data=new Map<string,string>()
  const store={getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>{data.set(k,v)},removeItem:(k:string)=>{data.delete(k)}}
  noteContact(store,id,'Fixture',0)
  assert.equal(dueFollowUp(store,60_000),null,'never left')
  noteLeft(store)
  assert.equal(dueFollowUp(store,2_000),null,'back too soon')
  assert.equal(dueFollowUp(store,60_000)?.name,'Fixture')
  closeFollowUp(store,id);noteContact(store,id,'Fixture',70_000);noteLeft(store)
  assert.equal(dueFollowUp(store,200_000),null,'already asked')
  noteContact(store,'other','Other',0);noteLeft(store)
  assert.equal(dueFollowUp(store,3*60*60*1000),null,'too long ago')
  data.set('moho-contact','not json');assert.equal(dueFollowUp(store),null)
})
test('sign-in returns to the review form of one listing only',()=>{
  assert.equal(safeReturnTo(`/business/${id}#write-review`),`/business/${id}#write-review`)
  for(const bad of [`/business/${id}#other`,`/business/${id}?x=1#write-review`,'/business/x#write-review',`//evil.test/business/${id}#write-review`])assert.equal(safeReturnTo(bad),'/')
})
test('a malformed admin report is unavailable, not empty',()=>{
  const report={start_day:'2026-11-26',end_day:'2026-12-25',totals:{helpful:0,problems:0},listings:[],suggestions:[]}
  assert.ok(parseLocalFeedback(report))
  for(const bad of [null,{},{...report,totals:null},{...report,listings:[{id}]},{...report,suggestions:null}])assert.equal(parseLocalFeedback(bad),null)
})
