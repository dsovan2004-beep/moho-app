import {test} from 'node:test'
import assert from 'node:assert/strict'
import {localOpeningsFor,openingsNeedingReview} from '../lib/local-openings'
const names=(city:string,at:string)=>localOpeningsFor(city,Date.parse(at)).map(x=>x.name)
test('local openings stay city-scoped and each place leaves when its own review is overdue',()=>{
  const now='2026-12-25T18:00:00Z'
  assert.deepEqual(names('Mountain House',now),['Wingstop','Domino’s Pizza','ARCO'])
  assert.deepEqual(names('Tracy',now),['Sprouts Farmers Market'])
  assert.deepEqual(names('Lathrop',now),['Sam’s Club','Cold Stone Creamery'])
  assert.deepEqual(names('Manteca',now),['Jersey Mike’s Subs'])
  assert.deepEqual(names('Tracy','2027-01-24T07:59:59Z'),['Sprouts Farmers Market'])
  assert.deepEqual(names('Tracy','2027-01-24T08:00:00Z'),[])
  assert.deepEqual(names('Mountain House','2027-01-24T08:00:00Z'),['ARCO'])
  assert.deepEqual(names('Mountain House','2027-01-29T08:00:00Z'),[])
  assert.deepEqual(localOpeningsFor('Tracy',NaN),[])
})
test('administration is warned a week before a place is hidden, and while it stays hidden',()=>{
  const at=(value:string)=>openingsNeedingReview(Date.parse(value))
  assert.deepEqual(at('2026-12-30T18:00:00Z'),[])
  assert.equal(at('2027-01-17T07:59:59Z').length,0)
  const soon=at('2027-01-17T08:00:00Z')
  assert.equal(soon.length,6);assert.ok(soon.every(x=>!x.hidden))
  const later=at('2027-01-24T08:00:00Z')
  assert.deepEqual(later.filter(x=>!x.hidden).map(x=>x.id),['mh-arco']);assert.equal(later.length,7)
  assert.ok(at('2027-01-29T08:00:00Z').every(x=>x.hidden))
})
