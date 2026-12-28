import { test } from 'node:test'
import assert from 'node:assert/strict'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ListingEvidence from '../app/components/ListingEvidence'
import { discoveryContext } from '../lib/business-discovery'
import { goodToKnow, servicesOnly } from '../lib/good-to-know'
import type { Business } from '../lib/supabase'

const tags = ['speaks Spanish', 'plumbing', 'same-day service', 'free estimates', 'emergency service', 'drain cleaning', 'speaks Punjabi']
const check = { checked_at: '2026-12-28T20:00:00Z', source_url: 'https://example.com/', checked_fields: [], service_areas: ['Tracy'], service_tags: tags, scope_note: 'Checked.' }

test('facts show in one fixed order with languages on one line', () => {
  assert.deepEqual(goodToKnow(tags), ['Free estimates', 'Same-day service', 'Emergency service', 'Speaks Punjabi, Spanish'])
  assert.deepEqual(goodToKnow(['emergency service', '24-hour emergency service']), ['24-hour emergency service'])
  assert.deepEqual(goodToKnow(['weekend appointments', 'accepts medi-cal', 'walk-ins welcome', 'accepting new patients']), ['Walk-ins welcome', 'Accepting new patients', 'Accepts Medi-Cal', 'Weekend appointments'])
  assert.deepEqual(goodToKnow(['sibling discount', 'accepts child care subsidies', 'free trial class']), ['Free trial class', 'Accepts child care subsidies', 'Sibling discount'])
})

test('a listing without stated facts shows none', () => {
  assert.deepEqual(goodToKnow(), [])
  assert.deepEqual(goodToKnow(['plumbing', 'spanish classes', 'emergency plumbing', 'constructor']), [])
})

test('facts are never listed or matched as services', () => {
  assert.deepEqual(servicesOnly(tags), ['plumbing', 'drain cleaning'])
  for (const compact of [true, false]) {
    const html = renderToStaticMarkup(React.createElement(ListingEvidence, { check, compact }))
    assert.match(html, /plumbing · drain cleaning/)
    assert.doesNotMatch(html, /free estimates|speaks/i)
  }
  // Two businesses that both offer free estimates are not related providers.
  const biz = { id: '1', name: 'A', city: 'Tracy', category: 'Home Services', listing_checks: check } as unknown as Business
  assert.deepEqual(discoveryContext(biz).tags, ['plumbing', 'drain cleaning'])
})
