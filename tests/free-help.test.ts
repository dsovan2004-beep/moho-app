import {test} from 'node:test'
import assert from 'node:assert/strict'
import {RELAUNCH_CITY_NAMES} from '../lib/cities'
import {FREE_HELP,activeFreeHelpNotices,freeHelpCity,freeHelpFor} from '../lib/free-help'

const places=FREE_HELP.flatMap(group=>group.places)
// Pantry lists copied from elsewhere go stale, and Lathrop's city site asks not to be read by AI.
const NOT_A_SOURCE=/foodpantries\.org|feedam\.org|findhelp\.org|plentiful\.org|ampleharvest|yelp|facebook|communityconnectionssjc|211sj|ci\.lathrop\.ca\.us/

test('every free help place says who, when and where that came from',()=>{
  for(const place of places) {
    assert.ok(place.who&&place.when&&place.what,place.name)
    assert.equal(new URL(place.source).protocol,'https:')
    assert.doesNotMatch(place.source,NOT_A_SOURCE,place.name)
    if(place.phone) assert.match(place.phone,/^\d{3}-\d{3}-\d{4}$/)
    if(/\bcall\b/i.test(place.when+place.who)) assert.ok(place.phone,`${place.name} says to call`)
  }
})
test('each city gets food, clothes, school and monthly help',()=>{
  for(const city of RELAUNCH_CITY_NAMES)
    assert.deepEqual(freeHelpFor(city).map(group=>group.key),['food','clothes','school','monthly'],city)
  assert.equal(freeHelpFor(null),FREE_HELP)
})
test('only the four cities filter the page',()=>{
  assert.equal(freeHelpCity('Tracy'),'Tracy')
  for(const value of [undefined,'All Cities','Brentwood',['Tracy']]) assert.equal(freeHelpCity(value),null)
})
test('the holiday notice ends by itself after January 3 Pacific time',()=>{
  assert.equal(activeFreeHelpNotices(new Date('2027-01-04T07:59:00Z')).length,1)
  assert.equal(activeFreeHelpNotices(new Date('2027-01-04T08:00:00Z')).length,0)
})
