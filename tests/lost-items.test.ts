import { test } from 'node:test'
import assert from 'node:assert/strict'
import { safeReturnTo } from '../lib/auth-return'
import { isItemReport, itemDraftProblem, itemReport, privateDetail, readItem } from '../lib/lost-items'

const draft = { kind: 'wallet', label: 'Small  brown wallet', where: 'Near Lincoln Park', date: '2026-12-24', details: 'Lost while walking.\nHas a zipper.' }

test('an item report keeps its details when saved and read back, and pets are never items', () => {
  const saved = itemReport(draft)
  assert.ok(saved.title.length <= 200 && isItemReport(saved))
  assert.deepEqual(readItem(saved), { kind: 'Wallet or purse', emoji: '👛', name: 'Small brown wallet', where: 'Near Lincoln Park', date: '2026-12-24', details: draft.details })
  assert.equal(readItem(itemReport({ ...draft, details: '' })).details, '')
  for (const title of ['Lost golden retriever, Buddy', 'Lost and found item', null, undefined]) assert.equal(isItemReport({ title }), false)
})
test('private details are refused', () => {
  for (const text of ['Call me at 209-555-0123', 'me@example.com', 'https://example.com/x', 'SSN 123-45-6789', 'card ending in 4821', 'passcode is 1234', 'Left at 1234 Oak Hollow Drive', '88 W Grant Line Rd', 'Tracking 1Z999AA10123456784']) assert.ok(privateDetail(text), text)
})
test('ordinary descriptions are accepted', () => {
  for (const text of ['Near 11th Street and Central Ave', '2 keys on a red ring near Main Street', 'A 5 minute drive from Safeway', 'Honda key, 2024 model', 'Lost on 12/24/2026', 'ZIP 95376', 'Around 3 pm by the park']) assert.equal(privateDetail(text), null, text)
})
test('a report needs a kind, a description, a place and a real past date', () => {
  assert.equal(itemDraftProblem(draft, '2026-12-25'), null)
  assert.equal(itemDraftProblem({ ...draft, date: '2026-12-25' }, '2026-12-25'), null)
  for (const change of [{ kind: 'dog' }, { label: ' ' }, { where: '' }, { date: '' }, { date: '2026-12-26' }, { details: 'Text 209 555 0123' }]) assert.ok(itemDraftProblem({ ...draft, ...change }, '2026-12-25'))
})
test('sign-in returns to the item form or report only', () => {
  const id = '52ae5f42-2b20-4e58-897a-a2a3861fa3bb'
  assert.equal(safeReturnTo('/lost-items/post?city=Tracy&status=found'), '/lost-items/post?city=Tracy&status=found')
  assert.equal(safeReturnTo('/lost-items/post?city=Elsewhere&next=//evil.example'), '/lost-items/post')
  assert.equal(safeReturnTo(`/lost-items/${id}`), `/lost-items/${id}`)
  assert.equal(safeReturnTo('/lost-items/../admin'), '/')
})
