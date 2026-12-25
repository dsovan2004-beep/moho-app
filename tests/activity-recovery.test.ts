import {test} from 'node:test'
import assert from 'node:assert/strict'
import {ActivityReadError,activityFailureSummary,recoverActivityRead} from '../lib/activity-recovery'

test('Activity retries a transient failed read once and returns actual data',async()=>{
  let calls=0,retries=0
  const rows=await recoverActivityRead(async()=>{if(++calls===1)throw new ActivityReadError('checks',503,'UPSTREAM');return ['actual-record']},()=>retries++)
  assert.deepEqual(rows,['actual-record']);assert.equal(calls,2);assert.equal(retries,1)
})
test('Activity preserves visible failure after a second transient error',async()=>{
  let calls=0
  await assert.rejects(recoverActivityRead(async()=>{calls++;throw new ActivityReadError('coverage',504)}),ActivityReadError)
  assert.equal(calls,2)
})
test('Activity retries dropped connections and unreachable-origin statuses',async()=>{
  for(const failure of [new Error('Network connection lost.'),...[520,521,522,523,524].map(s=>new ActivityReadError('events',s))]) {
    let calls=0
    assert.equal(await recoverActivityRead(async()=>{if(++calls===1)throw failure;return 'ok'}),'ok')
    assert.equal(calls,2)
  }
})
test('permission, query, rate limit and server SQL failures are not retried',async()=>{
  for(const status of [400,401,403,404,429,500]) {
    let calls=0;const failure=new ActivityReadError('businesses',status,'PRIVATE_QUERY_CODE')
    await assert.rejects(recoverActivityRead(async()=>{calls++;throw failure}),error=>error===failure)
    assert.equal(calls,1)
  }
})
test('safe Activity diagnostics identify stage without logging query, message or content',()=>{
  const e=new ActivityReadError('posts',503,'UPSTREAM');e.message='private post/query details'
  assert.deepEqual(activityFailureSummary(e),{stage:'posts',status:503,code:'UPSTREAM'})
  assert.deepEqual(activityFailureSummary(new Error('private request URL')),{stage:'transport',status:null,code:null,name:'Error'})
})
