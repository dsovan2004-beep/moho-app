import { test } from 'node:test'
import assert from 'node:assert/strict'
import { requestHref, serviceAndCity, understandRequest } from '../lib/local-request'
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
