import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseQuery, askDirectoryHref, bizHeading } from '../lib/ask'

test('specific searches must match the listing, not just its category', () => {
  const dentist = parseQuery('Dentist open today in Tracy')
  assert.deepEqual([dentist.city, dentist.intent, dentist.category, dentist.terms], ['Tracy', 'businesses', null, ['dentist']])
  const halal = parseQuery('Best halal restaurants in Mountain House')
  assert.deepEqual([halal.category, halal.terms], ['Restaurants', ['halal']])
  assert.equal(bizHeading(halal), '🏢 Halal restaurants in Mountain House')
})

test('known services use the checked service tag', () => {
  const plumber = parseQuery('plumber in Lathrop')
  assert.deepEqual([plumber.serviceTag, plumber.terms, plumber.intent], ['plumbing', [], 'businesses'])
  assert.equal(new URL(askDirectoryHref(plumber), 'https://x.test').searchParams.get('q'), 'plumbing')
})

test('event questions do not return unrelated businesses', () => {
  for (const q of ['Weekend events near me', 'Things to do in Manteca with kids', 'Farmers market near Tracy', 'Upcoming events in Tracy'])
    assert.equal(parseQuery(q).intent, 'events', q)
})

test('city names inside other words are not removed and Brentwood is not offered', () => {
  assert.equal(parseQuery('pizza brentwood').city, null)
  assert.deepEqual(parseQuery('showroom tile').terms, ['showroom', 'tile'])
})
