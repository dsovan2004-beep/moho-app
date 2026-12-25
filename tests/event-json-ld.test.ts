import {test} from 'node:test'
import assert from 'node:assert/strict'
import {buildEventJsonLd,pacificIso} from '../lib/event-json-ld'
const event={id:'fixture',title:'Storytime',description:'Stories and songs.',city:'Tracy',location:'Tracy Branch Library, Wadsworth Room, 20 E. Eaton Avenue, Tracy',start_date:'2027-01-05T18:30:00+00:00',end_date:'2027-01-05T19:00:00+00:00'}
const now=new Date('2027-01-01T00:00:00Z')
test('event data gives Pacific clock time with the right offset in winter and summer',()=>{
  assert.equal(pacificIso('2027-01-05T18:30:00+00:00'),'2027-01-05T10:30:00-08:00')
  assert.equal(pacificIso('2027-07-05T07:00:00Z'),'2027-07-05T00:00:00-07:00')
  assert.equal(pacificIso('2027-07-05'),'2027-07-05')
  assert.equal(pacificIso('soon'),null)
})
test('event data splits the place from its street address',()=>{
  const s=buildEventJsonLd(event,now)!
  assert.equal(s.startDate,'2027-01-05T10:30:00-08:00')
  assert.equal(s.endDate,'2027-01-05T11:00:00-08:00')
  assert.equal(s.location.name,'Tracy Branch Library, Wadsworth Room')
  assert.deepEqual(s.location.address,{'@type':'PostalAddress',streetAddress:'20 E. Eaton Avenue',addressLocality:'Tracy',addressRegion:'CA',addressCountry:'US'})
  assert.equal(buildEventJsonLd({...event,location:'20 E. Eaton Avenue, Tracy'},now)!.location.name,'20 E. Eaton Avenue')
})
test('no event data without a street address in that city, or once the event is over',()=>{
  for(const location of ['','Downtown Tracy','Online','20 E. Eaton Avenue, Stockton']) assert.equal(buildEventJsonLd({...event,location},now),null)
  assert.equal(buildEventJsonLd(event,new Date('2027-01-06T00:00:00Z')),null)
  assert.ok(!('endDate' in buildEventJsonLd({...event,end_date:undefined},now)!))
  assert.ok(!('endDate' in buildEventJsonLd({...event,end_date:'2027-01-05T18:00:00Z'},new Date('2027-01-05T17:00:00Z'))!))
})
