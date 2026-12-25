import {test} from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {CITY_PHOTOS} from '../lib/city-photos'
import {RELAUNCH_CITY_NAMES} from '../lib/cities'
test('every launch city has a real, dated, credited photo with reuse terms',()=>{
  assert.deepEqual(Object.keys(CITY_PHOTOS).sort(),[...RELAUNCH_CITY_NAMES].sort())
  const licenses:Record<string,string>={
    'Unsplash License':'https://unsplash.com/license',
    'Public domain':'https://creativecommons.org/publicdomain/mark/1.0/',
    'CC BY 4.0':'https://creativecommons.org/licenses/by/4.0/',
    'CC BY-SA 4.0':'https://creativecommons.org/licenses/by-sa/4.0/',
  }
  for (const [city,photo] of Object.entries(CITY_PHOTOS)) {
    assert.ok(photo.caption.includes(city),city)
    assert.match(photo.source,/^https:\/\/(unsplash\.com\/photos|commons\.wikimedia\.org\/wiki\/File:)/)
    assert.equal(licenses[photo.license],photo.licenseUrl)
    assert.ok(photo.author&&photo.notice&&photo.dateNote)
    // The visible caption names the year of any photo that is not from this year.
    const year=photo.capturedAt.slice(0,4)
    if(year!=='2026')assert.ok(photo.caption.endsWith(year)&&photo.dateNote.includes(year),city)
    for(const width of [800,1600])assert.ok(existsSync(`public/images/cities/${photo.file}-${width}.webp`))
  }
  assert.match(CITY_PHOTOS['Mountain House'].caption,/west of Mountain House/)
})
