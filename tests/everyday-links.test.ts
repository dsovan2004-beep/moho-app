import {test} from 'node:test'
import assert from 'node:assert/strict'
import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import EverydayLinks from '../app/components/EverydayLinks'

const hrefs=(city:string)=>[...renderToStaticMarkup(React.createElement(EverydayLinks,{city})).matchAll(/href="([^"]+)"/g)].map(match=>match[1])
test('home and city pages lead to every non-business page once, in the chosen city',()=>{
  assert.deepEqual(hrefs('Tracy'),['/new-resident/tracy#city-help','/school-kids?city=Tracy','/free-help?city=Tracy','/lost-and-found?city=Tracy','/lost-items?city=Tracy','/new-resident/tracy'])
  assert.ok(!hrefs('Lathrop').some(href=>href.includes('#city-help')))
})
