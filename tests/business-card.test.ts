import { test } from 'node:test'
import assert from 'node:assert/strict'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import BusinessContactActions from '../app/components/BusinessContactActions'
import HoursText from '../app/components/HoursText'
import ListingEvidence from '../app/components/ListingEvidence'
import { serviceAreaText, type ListingCheck } from '../lib/listing-evidence'
import { listingPlace } from '../lib/listing-place'

const check: ListingCheck = { checked_at: '2026-12-24T20:00:00Z', source_url: 'https://example.com/', checked_fields: ['phone'], service_areas: ['Tracy', 'Lathrop'], service_tags: ['plumbing'], scope_note: 'Phone checked on the website.' }

test('compact evidence keeps the date, areas, scope and source on every card', () => {
  const html = renderToStaticMarkup(React.createElement(ListingEvidence, { check, compact: true }, 'OWNER_LINKS'))
  const summary = html.slice(html.indexOf('<summary'), html.indexOf('</summary>'))
  assert.match(summary, /Website info checked Dec 24, 2026/)
  assert.match(summary, /Serves Tracy &amp; Lathrop/)
  for (const text of ['Phone checked on the website.', 'href="https://example.com/"', 'plumbing', 'OWNER_LINKS']) assert.ok(html.includes(text), text)
})

test('a business that lists only its own city does not repeat it beside the check date', () => {
  const render = (areas: string[], basedIn: string) => {
    const html = renderToStaticMarkup(React.createElement(ListingEvidence, { check: { ...check, service_areas: areas }, compact: true, basedIn }))
    const end = html.indexOf('</summary>')
    return [html.slice(0, end), html.slice(end)]
  }
  const [summary, details] = render(['Tracy'], 'Tracy')
  assert.doesNotMatch(summary, /Serves/)
  assert.match(details, /Serves Tracy/)
  assert.match(render(['Tracy'], 'Modesto')[0], /Serves Tracy/)
  assert.match(render(['Tracy', 'Lathrop'], 'Tracy')[0], /Serves Tracy &amp; Lathrop/)
})

test('hours never break inside a time range', () => {
  const html = renderToStaticMarkup(React.createElement(HoursText, { lines: ['Mon-Fri 9am-7pm', 'Sun emergency service only, 9am-6pm by phone'] }))
  assert.match(html, /nowrap">Mon-Fri 9am-7pm</)
  assert.match(html, /nowrap">9am-6pm</)
  assert.equal(html.replace(/<[^>]+>/g, ''), 'Mon-Fri 9am-7pm · Sun emergency service only, 9am-6pm by phone')
})

test('unchecked listings say so and still offer corrections', () => {
  const html = renderToStaticMarkup(React.createElement(ListingEvidence, { check: null, compact: true }, 'OWNER_LINKS'))
  assert.match(html, /not independently rechecked/)
  assert.match(html, /OWNER_LINKS/)
  assert.doesNotMatch(html, /✓|Official source/)
})

test('service areas and place read as one plain line', () => {
  assert.equal(serviceAreaText(['Manteca', 'Tracy', 'Lathrop', 'Mountain House']), 'all four cities')
  assert.equal(serviceAreaText(['Tracy', 'Lathrop', 'Manteca']), 'Tracy, Lathrop & Manteca')
  assert.equal(serviceAreaText(['Tracy']), 'Tracy')
  assert.equal(listingPlace({ city: 'Tracy', address: '1 Main St' }), '1 Main St, Tracy')
  assert.equal(listingPlace({ city: 'Tracy', address: '1 Main St, Tracy, CA' }), '1 Main St, Tracy, CA')
  assert.equal(listingPlace({ city: 'Tracy', address: '' }), 'Based in Tracy')
  assert.equal(listingPlace({ city: 'Service area only', address: '1 Main St' }), 'Office location not listed')
})

test('list cards show the phone number, not just a Call button', () => {
  const html = renderToStaticMarkup(React.createElement(BusinessContactActions, { phone: '(209) 555-0100', website: 'https://example.com/', businessName: 'Example', compact: true }))
  assert.match(html, />Call \(209\) 555-0100</)
  assert.match(html, /aria-label="Visit website — Example"/)
})
