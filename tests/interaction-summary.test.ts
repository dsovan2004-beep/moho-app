import {test} from 'node:test'
import assert from 'node:assert/strict'
import {INTERACTION_CITIES,interactionTotal,parseInteractionSummary} from '../lib/interaction-summary'
import {DIRECTORY_EVENTS} from '../lib/directory-metrics'
import {POST} from '../app/api/directory-events/route'
const valid={start_day_7:'2026-12-18',start_day_30:'2026-11-25',end_day:'2026-12-24',first_recorded_day:null as string|null,
  cities:INTERACTION_CITIES.flatMap(city=>DIRECTORY_EVENTS.map(event=>({city,event,last7:1,last30:2}))),
  businesses:[{id:'62c08daa-f23a-4b04-9b43-0042d9838837',name:'Fixture',views7:1,contacts7:0,views30:2,contacts30:1}]}
test('interaction totals separate windows and never turn malformed data into zero',()=>{
  const r=parseInteractionSummary(valid)!
  assert.equal(interactionTotal(r,'last7'),20);assert.equal(interactionTotal(r,'last30'),40)
  assert.equal(interactionTotal(parseInteractionSummary({...valid,businesses:[],cities:valid.cities.map(c=>({...c,last7:0,last30:0}))})!,'last30'),0)
  for(const bad of [null,{},{...valid,cities:valid.cities.slice(1)},{...valid,cities:[valid.cities[0],...valid.cities.slice(0,-1)]},{...valid,first_recorded_day:'soon'},
    {...valid,cities:valid.cities.map(c=>({...c,last7:3}))},{...valid,cities:valid.cities.map(c=>({...c,last30:'2'}))},{...valid,businesses:[{...valid.businesses[0],contacts30:-1}]}])assert.equal(parseInteractionSummary(bad),null)
})
test('only non-test events are saved, and a failed save does not fail the visit',async()=>{
  const keep={fetch:globalThis.fetch,info:console.info,warn:console.warn,url:process.env.NEXT_PUBLIC_SUPABASE_URL,key:process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}
  process.env.NEXT_PUBLIC_SUPABASE_URL='https://fixture.supabase.co';process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY='fixture'
  const id=valid.businesses[0].id,saves:unknown[]=[],warnings:any[]=[];let fail=false
  console.info=()=>{};console.warn=(v:unknown)=>{warnings.push(v)}
  globalThis.fetch=(async(url:any,init:any)=>{
    if(String(url).includes('/rpc/')){saves.push([String(url).split('/rpc/')[1],JSON.parse(init.body)]);return fail?Response.json({code:'PGRST202',message:'missing'},{status:404}):new Response(null,{status:204})}
    return Response.json([{id}])
  }) as typeof fetch
  const send=(test:boolean)=>POST(new Request('https://www.moholocal.com/api/directory-events',{method:'POST',headers:{origin:'https://www.moholocal.com','Content-Type':'application/json'},body:JSON.stringify({businessId:id,city:'Tracy',event:'call_click',test})}))
  try {
    assert.equal((await send(true)).status,204);assert.equal(saves.length,0)
    assert.equal((await send(false)).status,204);assert.deepEqual(saves,[['record_directory_interaction',{p_business:id,p_city:'Tracy',p_event:'call_click'}]])
    fail=true;assert.equal((await send(false)).status,204);assert.equal(warnings[0].code,'PGRST202')
  } finally {
    globalThis.fetch=keep.fetch;console.info=keep.info;console.warn=keep.warn
    for(const [k,v] of [['NEXT_PUBLIC_SUPABASE_URL',keep.url],['NEXT_PUBLIC_SUPABASE_ANON_KEY',keep.key]] as const)if(v===undefined)delete process.env[k];else process.env[k]=v
  }
})
