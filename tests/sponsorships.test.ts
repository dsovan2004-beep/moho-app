import {test} from 'node:test'
import assert from 'node:assert/strict'
import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {spotlightConfigErrors,activeSpotlight,SPOTLIGHTS,spotlightBusinessEligible,validSpotlight,type Spotlight,type SpotlightBusiness} from '../lib/sponsorships'
import {SpotlightCard} from '../app/components/SponsoredSpotlight'
import {GET} from '../app/api/spotlight/route'

const campaign:Spotlight={id:'fixture-only',businessId:'00000000-0000-4000-8000-000000000010',city:'Manteca',category:'Home Services',startsAt:'2026-12-11T18:00:00Z',endsAt:'2027-01-10T18:00:00Z',approved:true,paymentConfirmed:true}
const context={city:'Manteca',category:'Home Services'}
const business:SpotlightBusiness={id:campaign.businessId,name:'Fixture <Business>',city:'Stockton',category:'Home Services',status:'approved',verified:true,listing_checks:[{service_areas:['Manteca'],service_tags:['plumbing']}]}
test('no real sponsors are configured and unpaid/unreviewed campaigns cannot render',()=>{
  assert.deepEqual(SPOTLIGHTS,[])
  assert.equal(activeSpotlight([],context,new Date('2026-12-12')),undefined)
  for(const patch of [{paymentConfirmed:false},{approved:false},{city:'San Jose'},{businessId:'invalid'},{endsAt:'2027-01-11T18:00:00Z'},{category:'All'},{serviceKey:'dog-walking'}])assert.equal(validSpotlight({...campaign,...patch}),false)
})
test('placement is exact city/category/service, bounded by start-inclusive and end-exclusive dates',()=>{
  assert.equal(activeSpotlight([campaign],context,new Date(campaign.startsAt)),campaign)
  assert.equal(activeSpotlight([campaign],context,new Date(campaign.endsAt)),undefined)
  assert.equal(activeSpotlight([campaign],context,new Date('2026-12-11T17:59:59Z')),undefined)
  for(const c of [{...context,city:'Lathrop'},{...context,city:'All Cities'},{...context,category:'All'},{...context,query:'plumber'},{...context,serviceKey:'plumbing'}])assert.equal(activeSpotlight([campaign],c,new Date('2026-12-12')),undefined)
  assert.equal(activeSpotlight([campaign,{...campaign,id:'overlap'}],context,new Date('2026-12-12')),undefined)
})
test('paid delivery requires an approved public business and checked exact city/service, not office location',()=>{
  assert.equal(spotlightBusinessEligible(campaign,business),true)
  for(const patch of [{listing_checks:null},{city:'Manteca',listing_checks:[]},{status:'pending'},{verified:false},{id:'other'},{category:'Retail'}])assert.equal(spotlightBusinessEligible(campaign,{...business,...patch}),false)
  assert.equal(spotlightBusinessEligible({...campaign,serviceKey:'plumbing'},business),true)
  assert.equal(spotlightBusinessEligible({...campaign,serviceKey:'pet-sitting'},business),false)
})
test('spotlight visibly discloses payment, escapes business copy and preserves listing contact destination',()=>{
  const html=renderToStaticMarkup(React.createElement(SpotlightCard,{campaign,business}))
  assert.match(html,/Sponsored · Paid placement/)
  assert.match(html,/Fixture &lt;Business&gt;/)
  assert.match(html,/rel="sponsored"/)
  assert.match(html,/business\/00000000-0000-4000-8000-000000000010\?city=Manteca/)
  assert.doesNotMatch(html,/ratingValue|Guaranteed|mailto:|checkout|<script/)
})
test('empty delivery endpoint returns no invented sponsor or customer data and is not cached',async()=>{
  for(const query of ['city=Manteca&category=Home+Services','city=San+Jose&category=Home+Services','city=Manteca&city=Tracy&category=Retail','city=Manteca&category=Retail&receipt=private']) {
    const response=await GET(new Request(`https://www.moholocal.com/api/spotlight?${query}`))
    assert.equal(response.status,200)
    assert.equal(response.headers.get('cache-control'),'no-store')
    assert.deepEqual(await response.json(),{spotlight:null})
  }
})

test('preflight rejects future inventory collisions and duplicate IDs before delivery',()=>{
 assert.deepEqual(spotlightConfigErrors([]),[])
 assert.deepEqual(spotlightConfigErrors([campaign]),[])
 assert.match(spotlightConfigErrors([campaign,{...campaign,id:'future-overlap',startsAt:'2027-01-01T18:00:00Z',endsAt:'2027-01-15T18:00:00Z'}]).join(' '),/Overlapping/)
 assert.match(spotlightConfigErrors([campaign,campaign]).join(' '),/Duplicate/)
 assert.match(spotlightConfigErrors([{...campaign,paymentConfirmed:false}]).join(' '),/Invalid/)
 assert.deepEqual(spotlightConfigErrors([campaign,{...campaign,id:'adjacent',startsAt:campaign.endsAt,endsAt:'2027-02-09T18:00:00Z'}]),[])
 assert.deepEqual(spotlightConfigErrors([campaign,{...campaign,id:'different-city',city:'Tracy'}]),[])
})
