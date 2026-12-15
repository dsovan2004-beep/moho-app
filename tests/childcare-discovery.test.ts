import {test} from 'node:test'
import assert from 'node:assert/strict'
import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import ChildcareGuidance from '../app/components/ChildcareGuidance'
import {directoryMetadata} from '../lib/directory-metadata'
import {directoryHref} from '../lib/directory-filters'
test('childcare discovery preserves city and type, with no claim that a website check vets a caregiver',()=>{
 for(const city of ['Mountain House','Tracy','Lathrop','Manteca'])for(const service of ['babysitting','nanny-care','daycare']){
 const html=renderToStaticMarkup(React.createElement(ChildcareGuidance,{city,serviceKey:service}))
 assert.match(html,/does not verify caregiver background checks/)
 assert.match(html,/frcsj.org\/choosing-care/)
 assert.match(html,/cdss.ca.gov/)
 if(service!=='daycare')assert.ok(html.includes(new URLSearchParams({city,category:'Education',service:'daycare'}).toString().replaceAll('&','&amp;')))
 const m=directoryMetadata({city,category:'Education',service});assert.equal(m.robots,undefined);assert.ok(String(m.title).includes(city))
 const href=directoryHref({city,category:'Education',service,query:'',sort:'name'});assert.ok(href.includes(`service=${service}`))
 }
 assert.equal(renderToStaticMarkup(React.createElement(ChildcareGuidance,{city:'Tracy',serviceKey:'pet-sitting'})),'')
})
