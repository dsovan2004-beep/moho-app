import {test} from 'node:test'
import assert from 'node:assert/strict'
import {LAUNCH_CHECK_AT,accountsInWindow,alertMessage,alertWindow,runSignupAlerts} from '../workers/lib/signup-alerts'
import {OPERATOR_CONTACT} from '../lib/site-policy'
import type {Env} from '../workers/lib/types'
const base:Env={SUPABASE_URL:'https://fixture.supabase.test',SUPABASE_SERVICE_ROLE_KEY:'sb_secret_fixture',APP_ENV:'test'}
const at=Date.parse('2027-01-05T20:00:00Z')
const user=(created_at:string,extra={})=>({created_at,email:'new@example.test',email_confirmed_at:null,app_metadata:{provider:'email'},...extra})
async function run(reply:()=>Response|Promise<Response>,send:(m:any)=>Promise<{messageId:string}>,time=at){
 const original=globalThis.fetch;globalThis.fetch=async()=>reply()
 try{await runSignupAlerts({...base,EMAIL:{send},EMAIL_SENDER_ENABLED:'true'},time,[0,0])}finally{globalThis.fetch=original}
}
test('five-minute windows meet exactly, so each account is alerted once',()=>{
 const a=alertWindow(at),b=alertWindow(at+300_000+417)
 assert.equal(a.to,b.from);assert.equal(a.to-a.from,300_000);assert.equal(a.launchCheck,false)
 const edge=[user(new Date(a.to).toISOString())]
 assert.equal(accountsInWindow(edge,a.from,a.to).length+accountsInWindow(edge,b.from,b.to).length,1)
})
test('the launch check looks back seven days in one run only',()=>{
 const t=Date.parse(LAUNCH_CHECK_AT),w=alertWindow(t)
 assert.equal(t%300_000,0);assert.equal(w.launchCheck,true);assert.equal(w.to-w.from,7*86400_000)
 assert.equal(alertWindow(t+300_000).launchCheck,false);assert.equal(alertWindow(t-300_000).launchCheck,false)
})
test('one email goes to the operator only, and quiet windows send nothing',async()=>{
 const sent:any[]=[],send=async(m:any)=>{sent.push(m);return {messageId:'x'}}
 await run(()=>Response.json({users:[user('2027-01-05T10:00:00Z')]}),send);assert.equal(sent.length,0)
 await run(()=>Response.json({users:[user('2027-01-05T19:56:00Z')]}),send)
 assert.equal(sent.length,1);assert.equal(sent[0].to,OPERATOR_CONTACT);assert.equal(sent[0].subject,'New MoHoLocal sign-up')
 assert.match(sent[0].text,/new@example\.test\nSigned up Jan 5, 11:56\sAM Pacific with email and password\. Email not confirmed yet\./)
})
test('several sign-ups share one email and long lists are cut',()=>{
 const m=alertMessage(Array.from({length:60},()=>user('2027-01-05T19:56:00Z',{email_confirmed_at:'x',app_metadata:{provider:'google'}})))
 assert.equal(m.subject,'60 new MoHoLocal sign-ups');assert.match(m.text,/with Google\. Email confirmed\./);assert.match(m.text,/And 10 more\./)
 assert.doesNotMatch(alertMessage([user('2027-01-05T19:56:00Z',{email:'a@b.test\nVisit evil'})]).text,/\nVisit evil/)
})
test('brief failures are retried; lasting ones are logged without an address and never thrown',async()=>{
 let calls=0,sends=0
 await run(()=>++calls<3?new Response('',{status:522}):Response.json({users:[user('2027-01-05T19:56:00Z')]}),async()=>{if(++sends<3)throw Error('down');return {messageId:'x'}})
 assert.equal(calls,3);assert.equal(sends,3)
 const original=console.error,logs:unknown[]=[];console.error=(...a)=>{logs.push(a)}
 try{
  await run(()=>new Response('',{status:500}),async()=>{throw Error('unreachable')})
  await run(()=>Response.json({users:[user('2027-01-05T19:56:00Z')]}),async()=>{throw Error('rejected new@example.test')})
 }finally{console.error=original}
 assert.equal(logs.length,2);assert.match(JSON.stringify(logs),/accounts_500/);assert.doesNotMatch(JSON.stringify(logs),/example\.test/)
})
