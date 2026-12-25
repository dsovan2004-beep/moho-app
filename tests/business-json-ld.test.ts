import {test} from 'node:test'
import assert from 'node:assert/strict'
import {buildBusinessJsonLd} from '../lib/business-json-ld'
import {openingHours} from '../lib/opening-hours'
import {serializeJsonLd} from '../lib/json-ld'
import type {Business} from '../lib/supabase'
const business={id:'test',name:'Example',category:'Home Services',city:'Service area only',address:'',description:'Repairs',created_at:'2026-12-11'} satisfies Business
const check={checked_at:'2026-12-11',source_url:'https://example.test',checked_fields:[],service_areas:['Manteca','Tracy','Manteca','near Mountain House','95391','San Jose'],service_tags:[],scope_note:'Website only'}
test('structured coverage uses exact checked local cities without implying a visitor office',()=>{
 const schema=buildBusinessJsonLd({...business,listing_checks:[check]})
 assert.deepEqual(schema.areaServed,[{'@type':'City',name:'Manteca'},{'@type':'City',name:'Tracy'}])
 assert.equal(schema.address,undefined)
 assert.equal(schema.aggregateRating,undefined)
})
test('office location alone never creates travel coverage; an object-shaped check is supported',()=>{
 const schema=buildBusinessJsonLd({...business,city:'Stockton',address:'123 Example Street'})
 assert.equal(schema.areaServed,undefined)
 assert.deepEqual(schema.address,{'@type':'PostalAddress',streetAddress:'123 Example Street',addressLocality:'Stockton',addressRegion:'CA',addressCountry:'US'})
 assert.deepEqual(buildBusinessJsonLd({...business,listing_checks:check}).areaServed,[{'@type':'City',name:'Manteca'},{'@type':'City',name:'Tracy'}])
})
test('missing coverage stays absent and structured text remains safely serialized',()=>{
 for(const checks of [null,[],{...check,service_areas:[]}])assert.equal(buildBusinessJsonLd({...business,listing_checks:checks}).areaServed,undefined)
 assert.doesNotMatch(serializeJsonLd(buildBusinessJsonLd({...business,name:'</script><script>alert(1)</script>'})),/<script|<\/script/)
})

test('city, state and ZIP leave the street line, and only when the stored city matches',()=>{
 const at=(address:string,city='Tracy')=>buildBusinessJsonLd({...business,city,address}).address
 const rest={addressRegion:'CA',addressCountry:'US'}
 assert.deepEqual(at('2752 Naglee Rd, Tracy, CA 95304'),{'@type':'PostalAddress',streetAddress:'2752 Naglee Rd',addressLocality:'Tracy',postalCode:'95304',...rest})
 assert.deepEqual(at('10 Tracy Blvd Tracy, CA'),{'@type':'PostalAddress',streetAddress:'10 Tracy Blvd',addressLocality:'Tracy',...rest})
 assert.deepEqual(at('Tracy, CA'),{'@type':'PostalAddress',addressLocality:'Tracy',...rest})
 assert.equal((at('12390 E Mariposa Rd, Stockton, CA 95215','Manteca') as {streetAddress:string}).streetAddress,'12390 E Mariposa Rd, Stockton, CA 95215')
})
test('a precise business type needs one matching checked service',()=>{
 const type=(category:string,service_tags:string[])=>buildBusinessJsonLd({...business,category,listing_checks:[{...check,service_tags}]})['@type']
 assert.equal(type('Home Services',['plumbing','drain cleaning']),'Plumber')
 assert.equal(type('Home Services',['plumbing','heating and air conditioning']),'HomeAndConstructionBusiness')
 assert.equal(type('Education',['tutoring']),'LocalBusiness')
 assert.equal(type('Restaurants',[]),'Restaurant')
 assert.equal(type('Retail',['lawyer','attorney','family law']),'Attorney')
 assert.equal(type('Retail',['funeral home','cremation']),'LocalBusiness')
})
test('only plainly stated hours reach search engines',()=>{
 const spec=(days:string[],opens:string,closes:string)=>({'@type':'OpeningHoursSpecification',dayOfWeek:days,opens,closes})
 assert.deepEqual(openingHours('Thu-Sat 9am-5:30pm; Sun closed'),[spec(['Thursday','Friday','Saturday'],'09:00','17:30'),spec(['Sunday'],'00:00','00:00')])
 assert.deepEqual(openingHours('Mon 7:30am-12pm and 1pm-5pm'),[spec(['Monday'],'07:30','12:00'),spec(['Monday'],'13:00','17:00')])
 assert.deepEqual(openingHours('Mon-Tue 7am-7pm; Says it takes emergency calls 24 hours every day'),[spec(['Monday','Tuesday'],'07:00','19:00')])
 for(const text of ['',null,'Says it is open 24 hours every day','Office Mon-Fri 8am-5pm','Sat 8am-5pm by appointment only','Mon-Fri 9-5','Mon-Fri 9am-5pm; Fri 9am-3pm','Mon 13am-5pm','Fri 6pm-9am','Fri 9am-9am','Fri 11am-1am and 5pm-10pm','Sat-Mon 9am-5pm']) assert.deepEqual(openingHours(text),[],String(text))
 assert.ok(!('openingHoursSpecification' in buildBusinessJsonLd(business)))
})

test('hours are left out when an unreadable part covers a missing day, and extras do not hide regular hours',()=>{
 for(const text of ['Open nonstop from Mon 5am to Fri 9pm; Sat-Sun 6am-9pm','Mon-Fri 9am-5pm; Sat open 24 hours','Takeout Tue-Sun 11am-8:30pm; Mon closed','Mon-Thu 9am-5pm; Fridays 9am-midnight']) assert.deepEqual(openingHours(text),[],text)
 for(const extra of ['Sat by appointment','Sat 10am-2pm by appointment only','Closed 12pm-1pm for lunch','Walk-in vaccines Mon-Fri 12pm-3pm','Says it takes calls 24 hours every day','Jan 30 to Apr 15: Mon-Fri 8am-8pm and Sat 8am-5pm']) assert.deepEqual(openingHours(`Mon-Fri 9am-5pm; ${extra}`),openingHours('Mon-Fri 9am-5pm'),extra)
 assert.equal(openingHours('Mon-Fri 9am-5pm').length,1)
})

test('closing at or after midnight follows the late-night form Google documents',()=>{
 const spec=(days:string[],opens:string,closes:string)=>({'@type':'OpeningHoursSpecification',dayOfWeek:days,opens,closes})
 assert.deepEqual(openingHours('Sat 12pm-12am'),[spec(['Saturday'],'12:00','00:00')])
 assert.deepEqual(openingHours('Fri-Sat 6pm-2am'),[spec(['Friday','Saturday'],'18:00','02:00')])
 assert.deepEqual(openingHours('Fri 11am-2:30pm and 4:30pm-midnight'),[spec(['Friday'],'11:00','14:30'),spec(['Friday'],'16:30','00:00')])
})
