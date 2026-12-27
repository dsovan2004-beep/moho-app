import { test } from 'node:test'
import assert from 'node:assert/strict'
import { eventCardTitle } from '../lib/event-dates'
import { localOrder, type OrderRow } from '../lib/listing-order'
import { getPageCity, setPageCity, subscribePageCity } from '../lib/page-city'
import { EVERYDAY_NEEDS, SERVICE_GROUPS, groupServices } from '../lib/service-groups'
import { SERVICE_PAGES } from '../lib/service-pages'
import { serviceTerms } from '../lib/services'

test('every service page keeps exactly one link in the city page groups', () => {
  const linked = groupServices().flatMap(group => group.items.map(item => item.key))
  assert.deepEqual([...linked].sort(), SERVICE_PAGES.map(item => item.key).sort())
  assert.deepEqual(groupServices([]), [])
  for (const key of EVERYDAY_NEEDS) assert.ok(SERVICE_PAGES.some(item => item.key === key), key)
  assert.equal(new Set(SERVICE_GROUPS.map(group => group.category)).size, SERVICE_GROUPS.length)
})

test('an event card drops only its own date from the title', () => {
  const at = (title: string) => eventCardTitle({ title, start_date: '2026-12-28T23:00:00Z' })
  assert.equal(at('Book Buddies — December 28'), 'Book Buddies')
  assert.equal(at('Book Buddies — December 29'), 'Book Buddies — December 29')
  assert.equal(at('Holiday Market'), 'Holiday Market')
})

test('a plumber based in the city comes before one elsewhere that merely says "plumber"', () => {
  const row = (id: string, extra: Partial<OrderRow>): OrderRow => ({ id, name: id, category: 'Home Services', city: 'Tracy', phone: '(209) 555-0100', website: 'https://example.com/', ...extra })
  const rows = [
    row('next-city', { city: 'Manteca', description: 'Family plumber', name: 'Greer' }),
    row('here', { description: 'Drain cleaning and water heaters', name: 'Roto' }),
    row('mention', { description: 'Works with your plumber', name: 'Tile shop' }),
  ]
  const order = localOrder(rows, 'Tracy', 'plumber', new Date('2026-12-27T18:00:00Z'), { terms: serviceTerms('plumbing'), checked: new Set(['next-city', 'here']) })
  assert.deepEqual(order.map(item => item.id), ['here', 'next-city', 'mention'])
})

test('a page tells the top bar its city, and takes it back when it closes', () => {
  let calls = 0
  const stop = subscribePageCity(() => { calls++ })
  setPageCity('Tracy'); setPageCity('Tracy')
  assert.equal(getPageCity(), 'Tracy')
  setPageCity(null)
  assert.equal(calls, 2)
  stop()
})
