import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createClient} from '@supabase/supabase-js'
import {createServerFetch} from '../lib/server-fetch'
const fast={limits:[30,30,30],pauses:[0,0]}
const url='https://db.example/rest/v1/businesses'
test('a brief gateway failure or dropped connection is tried again',async()=>{
  for(const status of [502,503,520,522,524]) {
    let calls=0
    const read=createServerFetch(async()=>++calls===1?new Response('down',{status}):new Response('ok'),fast)
    assert.equal(await (await read(url)).text(),'ok');assert.equal(calls,2)
  }
  let calls=0
  const read=createServerFetch(async()=>{if(++calls===1)throw new TypeError('fetch failed');return new Response('ok')},fast)
  assert.equal((await read(url)).status,200)
})
test('a stuck read is stopped and tried again',async()=>{
  let calls=0
  const read=createServerFetch((_,init)=>++calls===1
    ?new Promise((_,reject)=>init!.signal!.addEventListener('abort',()=>reject(init!.signal!.reason)))
    :Promise.resolve(new Response('ok')),fast)
  assert.equal((await read(url)).status,200);assert.equal(calls,2)
})
test('every try has its own signal, or Next.js would hand back the first failure',async()=>{
  const signals:unknown[]=[]
  await createServerFetch(async(_,init)=>{signals.push(init?.signal);return new Response('',{status:522})},fast)(url)
  assert.equal(signals.length,3);assert.ok(signals.every(Boolean));assert.equal(new Set(signals).size,3)
})
test('a lasting failure is returned, real answers and writes are never repeated',async()=>{
  for(const [method,status,expected] of [['GET',522,3],['GET',404,1],['GET',401,1],['GET',500,1],['POST',522,1],['PATCH',503,1]] as const) {
    let calls=0
    const response=await createServerFetch(async()=>{calls++;return new Response('',{status})},fast)(url,{method})
    assert.equal(response.status,status);assert.equal(calls,expected,`${method} ${status}`)
  }
})
test('the database library adds no second round of tries',async()=>{
  let calls=0
  const db=createClient('https://db.example','key',{db:{retry:false},global:{fetch:createServerFetch(async()=>{calls++;return new Response('{}',{status:503})},fast)}})
  assert.equal((await db.from('businesses').select('id')).status,503);assert.equal(calls,3)
  const source=readFileSync('lib/supabase.ts','utf8')
  assert.match(source,/db: \{ retry: false \}/);assert.match(source,/fetch: createServerFetch\(\)/)
})
