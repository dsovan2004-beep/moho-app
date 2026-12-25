import {test} from 'node:test'
import assert from 'node:assert/strict'
import {RELAUNCH_CITY_NAMES} from '../lib/cities'
import {SCHOOL_KIDS,SCHOOL_KIDS_DATES,schoolKidsCity,schoolKidsDates,schoolKidsDirectoryLinks,schoolKidsFor} from '../lib/school-kids'

const places=SCHOOL_KIDS.flatMap(group=>group.places)
// Lists and news copy go stale; Lathrop's city site and edl.io files ask not to be read by automated tools.
const NOT_A_SOURCE=/greatschools|yelp|facebook|nextdoor|communityconnectionssjc|mantecabulletin|enrichment\.kids|ci\.lathrop\.ca\.us|teamsideline|edl\.io/

test('every school and kids place links its own page and gives a phone when it says to call',()=>{
  for(const place of places) {
    assert.ok(place.what&&place.facts.length,place.name)
    for(const href of [place.source,...(place.more??[]).map(link=>link.href)]) {
      assert.equal(new URL(href).protocol,'https:')
      assert.doesNotMatch(href,NOT_A_SOURCE,place.name)
    }
    if(place.phone) assert.match(place.phone,/^\d{3}-\d{3}-\d{4}$/)
    if(place.facts.some(fact=>/\b(call|ask)\b/i.test(fact.text))) assert.ok(place.phone,`${place.name} says to call`)
    assert.equal(new Set(place.facts.map(fact=>fact.label)).size,place.facts.length,place.name)
  }
})
test('each city has every topic, or says plainly what we could not find',()=>{
  for(const city of RELAUNCH_CITY_NAMES) for(const group of schoolKidsFor(city))
    assert.ok(group.places.length||group.gaps?.[city],`${city}: ${group.key}`)
  assert.equal(schoolKidsFor(null),SCHOOL_KIDS)
})
test('only the four cities filter the page',()=>{
  assert.equal(schoolKidsCity('Tracy'),'Tracy')
  for(const value of [undefined,'All Cities','Brentwood',['Tracy']]) assert.equal(schoolKidsCity(value),null)
})
test('a date leaves the list after its last day Pacific time',()=>{
  const last=(iso:string)=>schoolKidsDates('Mountain House',new Date(iso)).length
  assert.equal(last('2027-02-02T07:59:00Z'),1)
  assert.equal(last('2027-02-02T08:00:00Z'),0)
  assert.equal(schoolKidsDates(null,new Date('2026-12-25T20:00:00Z')).length,SCHOOL_KIDS_DATES.length)
})
test('directory links hide services with no provider, and survive a failed count',()=>{
  const labels=(counts:Map<string,number>|null)=>schoolKidsDirectoryLinks('child-care','Lathrop',counts).map(link=>link.label)
  assert.deepEqual(labels(new Map([['/lathrop/daycare',4]])),['Daycare'])
  assert.equal(labels(null).length,5)
  assert.ok(schoolKidsDirectoryLinks('child-care',null,null).every(link=>link.href.startsWith('/directory?city=All+Cities')))
  assert.deepEqual(schoolKidsDirectoryLinks('sign-up','Tracy',null),[])
})
