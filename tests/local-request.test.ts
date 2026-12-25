import { test } from 'node:test'
import assert from 'node:assert/strict'
import { requestHref, serviceAndCity, understandRequest, wholeNeed } from '../lib/local-request'
import { parseQuery, readAsRequest } from '../lib/ask'

const read = (text: string) => { const r = understandRequest(text); return r && [r.service ?? r.search, r.city] }

test('requests typed the way neighbors ask name one job and city', () => {
  for (const [text, need, city] of [
    ['Looking for a good handyman to fix my fence in Tracy', 'handyman', 'Tracy'],
    ['anyone know a honest plumber?', 'plumbing', null],
    ['Clogged drain', 'plumbing', null],
    ['babysitter for Saturday night Mountain House', 'babysitting', 'Mountain House'],
    ['AC not working', 'heating-air-conditioning', null],
    ['affordable house cleaning lady', 'house-cleaning', null],
    ['kids haircut for my 3 year old', 'haircut', null],
    ['Pediatrician tracy', 'pediatric', 'Tracy'],
    ['someone to cut my grass in River Islands', 'landscaping', 'Lathrop'],
    ['We are moving to Manteca, who is a good dentist?', 'dentist', 'Manteca'],
    ['dog groomer that does nail trims', 'grooming', null],
    ['Mountain House movers', 'moving', 'Mountain House'],
  ] as const) assert.deepEqual(read(text), [need, city], text)
})

test('unclear, unrelated and emergency text is left alone', () => {
  for (const text of ['', 'moving to Tracy soon', 'Mountain House cleaning', 'I smell gas', 'gas leak plumber', 'lost dog near the vet',
    'IKEA dresser for sale', 'best sushi', 'space for rent', 'back pain', 'plants', 'Tracy or Manteca'])
    assert.equal(understandRequest(text), null, text)
})

test('a search that is only one need is read by its meaning', () => {
  for (const [text, label, city] of [
    ['vet', 'Veterinary care', null], ['Eye doctor', 'Eye doctors', null], ['tax preparer near me', 'Tax & accounting', null],
    ['best dentist in Tracy', 'Dentists', 'Tracy'], ['doctor', 'Doctors & clinics', null], ['mechanics', 'Car repair', null],
    ['roofer', 'Roof repair', null], ['dog sitter manteca', 'Pet sitting', 'Manteca'], ['nails', 'Nail salons', null],
  ] as const) { const need = wholeNeed(text); assert.deepEqual([need?.label, need?.city], [label, city], text) }
  assert.ok(!wholeNeed('birthday cake')!.terms!.some(term => "baker's heating".includes(term)))
  // Names and longer sentences keep their literal words.
  for (const text of ['', 'The Lock Doctors', 'Taqueria Yvette', "Yolie's Towing", 'Manteca Floral', 'near me', 'moving to Tracy', 'Tracy'])
    assert.equal(wholeNeed(text), null, text)
  // Loose words stay out of sentences: these are not requests for a salon or an optician.
  for (const text of ['nails in my tire', 'found glasses at the park']) assert.notEqual(understandRequest(text)?.label, text.includes('nails') ? 'Nail salons' : 'Eye doctors', text)
})

test('two cities are not narrowed to one', () => {
  assert.deepEqual(read('plumber for Tracy and Manteca'), ['plumbing', null])
})

test('only a bare service and city is certain before searching', () => {
  assert.deepEqual([serviceAndCity('plumber tracy')?.tag, serviceAndCity('Plumber in Tracy')?.city], ['plumbing', 'Tracy'])
  for (const text of ['plumber', 'honest plumber tracy', 'Tracy', 'Tracy Honda', '']) assert.equal(serviceAndCity(text), null, text)
})

test('links go to the city service page or a directory search', () => {
  assert.equal(requestHref(understandRequest('need a plumber')!, 'Lathrop'), '/lathrop/plumbing')
  assert.equal(requestHref(understandRequest('dentist in Tracy')!, 'Lathrop'), '/directory?city=Tracy&category=All&q=dentist')
  assert.equal(requestHref(understandRequest('need a plumber')!, 'All Cities'), '/directory?city=All+Cities&category=All&q=plumbing')
})

test('Ask MoHo reads a sentence as one need', () => {
  const request = readAsRequest(parseQuery('Does anyone know an honest plumber in Tracy who can fix a leak'))!
  assert.deepEqual([request.serviceTag, request.city, request.terms, request.label], ['plumbing', 'Tracy', [], 'Plumbing'])
  assert.equal(readAsRequest(parseQuery('halal restaurants')), null)
})

test('newer needs reach their own businesses',()=>{
  for(const [text,label] of [['Need a divorce lawyer in Tracy','Lawyers'],['drivers ed for my teen','Driving schools'],['looking for a marriage counselor','Therapists & counseling'],['skin doctor Manteca','Skin doctors'],['physical therapist','Physical therapy']] as const) assert.equal(understandRequest(text)?.label,label,text)
})
