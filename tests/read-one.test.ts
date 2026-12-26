import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {readOne} from '../lib/read-one'
const row={id:'a'}
test('a missing record and a malformed ID are the only "not found" answers',async()=>{
  assert.equal(await readOne('x',async()=>({data:null,error:null,status:200})),null)
  assert.equal(await readOne('x',async()=>({data:null,error:{code:'22P02'},status:400})),null)
  assert.deepEqual(await readOne('x',async()=>({data:row,error:null,status:200})),row)
})
test('a brief database failure is retried once and the page still loads',async()=>{
  let calls=0
  assert.deepEqual(await readOne('x',async()=>++calls===1?{data:null,error:{code:''},status:503}:{data:row,error:null,status:200}),row)
  assert.equal(calls,2)
})
test('a failure that lasts is an error, never a missing page',async()=>{
  await assert.rejects(readOne('x',async()=>({data:null,error:{},status:503})),/could not load/)
  await assert.rejects(readOne('x',async()=>({data:null,error:{code:'42501'},status:401})),/could not load/)
})
test('listing, event and community pages all read through it',()=>{
  for(const page of ['business','events','community']) assert.match(readFileSync(`app/${page}/[id]/page.tsx`,'utf8'),/readOne</)
})
