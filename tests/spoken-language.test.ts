import { test } from 'node:test'
import assert from 'node:assert/strict'
import { goodToKnow } from '../lib/good-to-know'
import { wholeNeed } from '../lib/local-request'
import { languageOnly, spokenRequest } from '../lib/spoken-language'

test('a search for the language alone is read in English and Spanish', () => {
  for (const query of ['speaks Spanish', 'spanish speaking', 'Se habla español', 'habla espanol', 'hablan español', 'en español', 'bilingual', 'bilingüe', 'se habla español tracy', 'someone who speaks spanish near me']) {
    const request = spokenRequest(query)
    assert.ok(request, query)
    assert.ok(languageOnly(request), query)
    assert.deepEqual(goodToKnow([request.tag]), ['Speaks Spanish'])
  }
})

test('the job in the same search is kept', () => {
  for (const [query, job] of [['plumber se habla español', 'plumber'], ['plumber who speaks spanish', 'plumber'], ['spanish speaking lawyer', 'lawyer'], ['plomero que habla español', 'plumber'],
    ['necesito un abogado que hable español en Manteca', 'lawyer'], ['bilingual dentist', 'dentist']]) {
    const request = spokenRequest(query)
    assert.ok(request && !languageOnly(request), query)
    assert.equal(wholeNeed(request.rest)?.label, wholeNeed(job)!.label, query)
  }
})

test('learning Spanish and Spanish food are other searches', () => {
  for (const query of ['spanish classes', 'learn to speak spanish', 'bilingual preschool', 'clases en español', 'spanish food', 'spanish tile roof', 'plumber']) assert.equal(spokenRequest(query), null, query)
})

test('"bilingual" in a listing does not claim Spanish', () => {
  assert.ok(!spokenRequest('se habla español')!.terms.includes('bilingual'))
  assert.ok(spokenRequest('bilingual lawyer')!.terms.includes('bilingual'))
})
