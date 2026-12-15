import {test} from 'node:test'
import assert from 'node:assert/strict'
import {eventDetailMetadata} from '../lib/event-metadata'
const event={id:'fixture',title:'Community craft',city:'Tracy',start_date:'2026-12-16T00:00:00Z',end_date:'2026-12-16T01:00:00Z',location:'Tracy Library'}
test('event discovery names its real city, Pacific date and stable detail canonical',()=>{
 const m=eventDetailMetadata(event,new Date('2026-12-15T08:00:00Z'))
 assert.equal(m.title,'Community craft — Tracy | MoHoLocal')
 assert.match(m.description!,/December 15, 2026/)
 assert.match(m.description!,/Tracy Library/)
 assert.equal(m.alternates?.canonical,'https://www.moholocal.com/events/fixture')
 assert.equal(m.openGraph?.url,'https://www.moholocal.com/events/fixture')
 assert.equal(m.robots,undefined)
})
test('expired events describe the archive and outside-city events stay outside local indexing',()=>{
 assert.match(eventDetailMetadata(event,new Date('2026-12-17')).description!,/^Past event/)
 assert.deepEqual(eventDetailMetadata({...event,city:'Brentwood'}).robots,{index:false,follow:true})
 for(const city of ['Mountain House','Tracy','Lathrop','Manteca'])assert.equal(eventDetailMetadata({...event,city}).robots,undefined)
})
