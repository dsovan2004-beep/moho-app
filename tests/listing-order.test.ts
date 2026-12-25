import { test } from 'node:test'
import assert from 'node:assert/strict'
import { localOrder, localOrderNote, type OrderRow } from '../lib/listing-order'
import { listingHours } from '../lib/listing-hours'
import { directoryHref } from '../lib/directory-filters'

const now = new Date('2026-12-25T18:00:00Z')
const row = (id: string, extra: Partial<OrderRow> = {}): OrderRow => ({ id, name: id, category: 'Home Services', city: 'Tracy', phone: '(209) 555-0100', website: 'https://example.com/', ...extra })
const checked = (checked_at: string) => ({ listing_checks: { checked_at } })
const ids = (rows: OrderRow[]) => rows.map(item => item.id)

test('local first: based here, then reachable, then fuller recent details', () => {
  const rows = [
    row('elsewhere-full', { city: 'Modesto', hours: 'Mon-Fri 9-5', ...checked('2026-12-24T00:00:00Z') }),
    row('no-contact', { phone: null, website: null, hours: 'Mon-Fri 9-5', ...checked('2026-12-24T00:00:00Z') }),
    row('phone-only', { website: null }),
    row('old-check', checked('2025-01-01T00:00:00Z')),
    row('recent-check', checked('2026-12-24T00:00:00Z')),
    row('full', { hours: 'Mon-Fri 9-5', ...checked('2026-12-24T00:00:00Z') }),
  ]
  assert.deepEqual(ids(localOrder(rows, 'Tracy', '', now)), ['full', 'recent-check', 'old-check', 'phone-only', 'no-contact', 'elsewhere-full'])
  assert.equal(ids(localOrder(rows, 'Modesto', '', now))[0], 'elsewhere-full')
})

test('ratings and paid flags never move a listing', () => {
  const rows = Array.from({ length: 12 }, (_, i) => row(`b${i}`))
  const paid = rows.map((item, i) => ({ ...item, featured: i === 7, rating: i === 3 ? 5 : 1, review_count: 99 }))
  assert.deepEqual(ids(localOrder(paid, 'Tracy', '', now)), ids(localOrder(rows, 'Tracy', '', now)))
  assert.match(localOrderNote('Tracy'), /not a rating, and payment never changes it/)
})

test('similar listings hold their place all day, whatever order they arrive in, then take turns', () => {
  const rows = Array.from({ length: 200 }, (_, i) => row(`00000000-0000-4000-8000-${String(i).padStart(12, '0')}`))
  const today = ids(localOrder(rows, 'Tracy', '', now))
  assert.deepEqual(ids(localOrder([...rows].reverse(), 'Tracy', '', new Date('2026-12-26T07:59:00Z'))), today)
  const firsts = new Set(Array.from({ length: 30 }, (_, i) => ids(localOrder(rows, 'Tracy', '', new Date(now.getTime() + i * 86400000)))[0]))
  assert.ok(firsts.size > 20, `${firsts.size} different first listings in 30 days`)
  const pages = Array.from({ length: 10 }, (_, i) => today.slice(i * 20, i * 20 + 20)).flat()
  assert.equal(new Set(pages).size, 200)
})

test('search closeness comes before local order', () => {
  const rows = [
    row('local-mention', { description: 'We also do piano tuning' }),
    row('away-name', { name: 'Piano Tuning Co', city: 'Modesto' }),
    row('local-name', { name: 'Tracy Piano Tuning' }),
  ]
  assert.deepEqual(ids(localOrder(rows, 'Tracy', 'Piano  tuning', now)), ['away-name', 'local-name', 'local-mention'])
})

test('a named or checked provider comes before a passing mention of a need', () => {
  const rows = [row('mention', { hours: 'Mon-Fri 9-5' }), row('name', { name: 'Tracy Optometry', city: 'Lathrop' }), row('checked', { city: 'Lathrop' })]
  const order = ids(localOrder(rows, 'Tracy', '', now, { terms: ['optometr'], checked: new Set(['checked']) }))
  assert.equal(order[2], 'mention')
})

test('hours show as written, one line per day group, and nothing when missing', () => {
  assert.deepEqual(listingHours('Mon-Fri 9am-6pm, Sat 10am-4pm; Sun closed'), ['Mon-Fri 9am-6pm', 'Sat 10am-4pm', 'Sun closed'])
  assert.deepEqual(listingHours('Mon-Fri 9am-12pm, 1pm-5pm'), ['Mon-Fri 9am-12pm, 1pm-5pm'])
  assert.deepEqual(listingHours('Mon, Wed, Fri 9am-5pm'), ['Mon, Wed, Fri 9am-5pm'])
  assert.deepEqual(listingHours('Mon-Fri 9-5, Sat, Sun 10-4'), ['Mon-Fri 9-5', 'Sat, Sun 10-4'])
  assert.deepEqual(listingHours('Open 24 hours'), ['Open 24 hours'])
  for (const empty of [undefined, null, '', '  ', 'N/A', 'Not listed', '-']) assert.deepEqual(listingHours(empty), [])
})

test('A to Z stays a choice in directory links', () => {
  const filters = { city: 'Tracy', category: 'All', query: '', sort: 'local' }
  assert.match(directoryHref(filters), /sort=local/)
  assert.match(directoryHref(filters, { sort: 'name' }), /sort=name/)
})
