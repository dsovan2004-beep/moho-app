import {test} from 'node:test'
import assert from 'node:assert/strict'
import {showHolidayGreeting} from '../lib/holiday-greeting'
test('holiday greeting shows through January 1 Pacific and then stops by itself',()=>{
  assert.equal(showHolidayGreeting(Date.parse('2026-12-25T02:00:00-08:00')),true)
  assert.equal(showHolidayGreeting(Date.parse('2027-01-01T23:59:00-08:00')),true)
  assert.equal(showHolidayGreeting(Date.parse('2027-01-02T00:00:00-08:00')),false)
  assert.equal(showHolidayGreeting(Date.parse('2027-12-10T12:00:00-08:00')),false)
})
