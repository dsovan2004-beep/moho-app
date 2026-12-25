import {test} from 'node:test'
import assert from 'node:assert/strict'
import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {ListingNumbersTable} from '../app/components/ListingNumbers'
import {DIRECTORY_EVENTS} from '../lib/directory-metrics'
import {parseListingNumbers} from '../lib/listing-numbers'
const valid=(n=3)=>({start_day_7:'2026-12-19',start_day_30:'2026-11-26',end_day:'2026-12-25',totals:DIRECTORY_EVENTS.map(event=>({event,last7:n,last30:n*2}))})
const html=(v:unknown)=>renderToStaticMarkup(React.createElement(ListingNumbersTable,{numbers:parseListingNumbers(v)!,name:'Fixture'}))
test('malformed owner numbers are unavailable, never zero',()=>{
  const v=valid()
  assert.ok(parseListingNumbers(v))
  for(const bad of [null,{},{...v,totals:v.totals.slice(1)},{...v,totals:[v.totals[0],...v.totals.slice(0,-1)]},{...v,end_day:null},
    {...v,totals:v.totals.map(t=>({...t,last7:99}))},{...v,totals:v.totals.map(t=>({...t,last30:'6'}))}])assert.equal(parseListingNumbers(bad),null)
})
test('owners see every count, a plain meaning and no sales pitch',()=>{
  const page=html(valid())
  for(const text of ['Page views','Taps to call','Taps to text','Taps to your website','Taps for directions','Counting began Dec 23, 2026','does not mean the call'])assert.ok(page.includes(text),text)
  assert.ok(!page.includes('Nothing counted yet'))
  assert.ok(html(valid(0)).includes('Nothing counted yet'))
  assert.doesNotMatch(page,/upgrade|price|sponsor|\$/i)
  assert.ok(!html({...valid(),start_day_30:'2026-12-23'}).includes('not complete yet'))
})
