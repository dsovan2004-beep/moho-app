import { test } from 'node:test'
import assert from 'node:assert/strict'
import { searchSuggestion } from '../lib/search-suggestion'
import { directoryRecovery } from '../lib/directory-recovery'

test('typos and split words suggest a known search', () => {
  for (const [typed, expected] of [['plumer', 'plumber'], ['handy man', 'handyman'], ['electritian', 'electrician'],
    ['dentsit', 'dentist'], ['Resturant', 'restaurant'], ['lock smith', 'locksmith'], ['pest controll', 'pest control'], ['hvca', 'hvac']])
    assert.equal(searchSuggestion(typed), expected, typed)
})

test('correct, short and unrelated searches get no suggestion', () => {
  for (const typed of ['plumber', 'Dentist', 'spa', 'vet', '', 'Liquid Solutions', 'Kyle', 'water damage', "a'b%,id.in.(x)"])
    assert.equal(searchSuggestion(typed), null, typed)
})

test('the suggestion comes first and keeps the chosen city', () => {
  const [first] = directoryRecovery({ city: 'Tracy', category: 'All', query: 'plumer', sort: 'name' })
  assert.equal(first.label, 'Search for “plumber” instead')
  const params = new URL(first.href, 'https://x.test').searchParams
  assert.deepEqual([params.get('city'), params.get('q')], ['Tracy', 'plumber'])
})
