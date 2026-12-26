import {test} from 'node:test'
import assert from 'node:assert/strict'
import {businessDescription,businessTitle} from '../lib/business-metadata'
import {MOVED_LISTINGS,movedListing} from '../lib/moved-listings'
import {eventsMetadata} from '../lib/event-metadata'
const base={name:'Marshalls Tracy',category:'Retail',city:'Tracy',description:'Clothing and home goods store.',address:'2886 W Grant Line Rd',phone:'(209) 555-0100',website:'https://example.com',hours:''}
test('listing titles name only details the listing has and do not repeat the city',()=>{
  assert.equal(businessTitle(base),'Marshalls Tracy: Address, Phone & Website | MoHoLocal')
  assert.equal(businessTitle({...base,name:'Kohl’s',phone:'',website:''}),'Kohl’s in Tracy, CA: Address | MoHoLocal')
  assert.equal(businessTitle({...base,name:'Kohl’s',phone:'',website:'',address:''}),'Kohl’s in Tracy, CA: Retail | MoHoLocal')
})
test('a business without a listed office never gets an address or city claim',()=>{
  const mobile={...base,name:'Mr. Rooter',city:'Service area only',address:'Private'}
  assert.equal(businessTitle(mobile),'Mr. Rooter: Phone & Website | MoHoLocal')
  assert.doesNotMatch(businessDescription(mobile),/Private|Service area only/)
  assert.match(businessDescription({...mobile,description:''}),/serving local cities/)
})
test('listing descriptions lead with the address and end on a whole word',()=>{
  assert.equal(businessDescription(base),'2886 W Grant Line Rd, Tracy, CA. Clothing and home goods store.')
  assert.equal(businessDescription({...base,address:'1 Main St, Tracy, CA 95376'}),'1 Main St, Tracy, CA 95376. Clothing and home goods store.')
  const long=businessDescription({...base,description:'word '.repeat(80)})
  assert.ok(long.length<=160);assert.match(long,/word…$/)
})
test('season and month event views share one city address',()=>{
  const lathrop=eventsMetadata({city:'Lathrop',season:'2026',month:'12'} as {city:string})
  assert.equal(lathrop.title,'Lathrop Events: Dates, Times & Places | MoHoLocal')
  assert.equal(lathrop.alternates?.canonical,'https://www.moholocal.com/events?city=Lathrop')
  for(const city of ['Brentwood',['Tracy'],undefined]) assert.equal(eventsMetadata({city}).alternates?.canonical,'https://www.moholocal.com/events')
})
test('only confirmed duplicates redirect, and never to another moved listing',()=>{
  const target=movedListing('d0821b3f-61c7-455d-a11d-6da254844bb9')
  assert.equal(target,'/business/4b2abf36-68be-4b40-aac4-f7e463642782')
  assert.equal(movedListing(target!.split('/').pop()!),null)
  assert.equal(movedListing('constructor'),null)
  const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
  for(const [from,to] of Object.entries(MOVED_LISTINGS)) {
    assert.match(from,uuid);assert.match(to,uuid)
    assert.equal(movedListing(to),null,`${from} must reach its listing in one step`)
  }
})
