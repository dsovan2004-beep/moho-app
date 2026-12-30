import { test } from 'node:test'
import assert from 'node:assert/strict'
import { forgetReturn, recallReturn, rememberReturn, safeReturnTo } from '../lib/auth-return'
import { eventDateParts, pacificInstant, pacificToday } from '../lib/event-dates'
import { isInAppBrowser } from '../lib/in-app-browser'
import { webAddress } from '../lib/web-address'

function box(): Storage {
  const kept = new Map<string, string>()
  return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => { kept.set(k, v) }, removeItem: (k: string) => { kept.delete(k) } } as Storage
}

test('an emailed link opened in a new tab still returns to the form', () => {
  const local = box(), now = Date.now()
  rememberReturn('/submit', box(), local, now)
  assert.equal(recallReturn(box(), local, now + 60_000), '/submit')
  assert.equal(recallReturn(box(), local, now + 25 * 3600_000), null)
  local.setItem('moho-auth-return', 'not json')
  assert.equal(recallReturn(box(), local, now), null)
  rememberReturn('/submit', box(), local, now)
  forgetReturn(box(), local)
  assert.equal(recallReturn(box(), local, now), null)
})
test('sharing a pet report survives sign-in', () => assert.equal(safeReturnTo('/share-pet-report'), '/share-pet-report'))
test('a typed event time stays on its own Pacific day', () => {
  assert.equal(pacificInstant('2026-12-31', '19:00'), '2027-01-01T03:00:00.000Z')
  assert.equal(pacificInstant('2027-07-04', '09:30'), '2027-07-04T16:30:00.000Z')
  assert.equal(eventDateParts(pacificInstant('2026-12-31', '00:00')!).day, '31')
  // The clocks change on March 14, 2027.
  assert.equal(pacificInstant('2027-03-14', '01:30'), '2027-03-14T09:30:00.000Z')
  assert.equal(pacificInstant('2027-03-14', '03:30'), '2027-03-14T10:30:00.000Z')
  assert.equal(pacificInstant('2026-12-31', ''), null)
  assert.equal(pacificToday(new Date('2026-12-31T05:00:00Z')), '2026-12-30')
})
test('web addresses are finished for people', () => {
  assert.equal(webAddress(' mybusiness.com '), 'https://mybusiness.com/')
  assert.equal(webAddress('www.facebook.com/events/1'), 'https://www.facebook.com/events/1')
  assert.equal(webAddress('http://shop.example'), 'http://shop.example/')
  assert.equal(webAddress(''), '')
  for (const bad of ['none', 'call me please', 'javascript:alert(1)', 'mailto://a.com', 'me@mail.com', 'https://']) assert.equal(webAddress(bad), null, bad)
})
test('in-app browsers are told apart from real ones', () => {
  assert.ok(isInAppBrowser('Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 [FBAN/FBIOS;FBAV/500.0]'))
  assert.ok(isInAppBrowser('Mozilla/5.0 (Linux; Android 16; Pixel 9; wv) AppleWebKit/537.36 Version/4.0 Chrome/143.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/500.0;]'))
  assert.ok(!isInAppBrowser('Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 Version/19.1 Mobile/15E148 Safari/604.1'))
  assert.ok(!isInAppBrowser('Mozilla/5.0 (Linux; Android 16) Chrome/143.0 Mobile Safari/537.36'))
})
