import {test} from 'node:test'
import assert from 'node:assert/strict'
import {buildBusinessJsonLd} from '../lib/business-json-ld'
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
