import {test} from 'node:test'
import assert from 'node:assert/strict'
import {legacyBestDestination} from '../lib/legacy-discovery'
const params=(destination:string|null)=>new URL(destination!,'https://www.moholocal.com').searchParams

test('old category bookmarks retain city and category without a ranking destination',()=>{
  assert.equal(legacyBestDestination('restaurants','tracy'),'/tracy/restaurants')
  assert.equal(legacyBestDestination('home-services','mountain-house'),'/mountain-house/home-services')
  assert.equal(legacyBestDestination('restaurants','brentwood'),'/directory?city=Brentwood&category=Restaurants')
  assert.equal(params(legacyBestDestination('health-and-wellness','brentwood')).get('category'),'Health & Wellness')
})
test('plumber bookmark opens a checked exact-service shortlist rather than all home services',()=>{
  assert.equal(legacyBestDestination('plumbers','mountain-house'),'/mountain-house/plumbing')
  const p=params(legacyBestDestination('plumbers','brentwood'))
  assert.equal(p.get('service'),'plumbing')
  assert.equal(p.get('category'),'Home Services')
})
test('subcategory bookmarks use visible text filters rather than silently broadening the category',()=>{
  assert.equal(legacyBestDestination('pizza','lathrop'),'/lathrop/pizza')
  assert.equal(params(legacyBestDestination('pizza','brentwood')).get('q'),'pizza')
  assert.equal(params(legacyBestDestination('doctors','manteca')).get('q'),'doctor')
  assert.equal(params(legacyBestDestination('dentists','brentwood')).get('q'),'dentist')
})
test('needs with a page of their own go straight to it',()=>{
  assert.equal(legacyBestDestination('dentists','manteca'),'/manteca/dentists')
  assert.equal(legacyBestDestination('hair-salons','lathrop'),'/lathrop/haircuts')
  assert.equal(legacyBestDestination('pizza','tracy'),'/best-pizza-tracy')
})
test('unknown and inherited object properties are not valid routes or redirect targets',()=>{
  for(const [category,city] of [['constructor','tracy'],['pizza','__proto__'],['unsupported','tracy'],['pizza','https://example.com']]) assert.equal(legacyBestDestination(category,city),null)
})
