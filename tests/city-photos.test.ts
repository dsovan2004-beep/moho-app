import {test} from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {CITY_PHOTOS} from '../lib/city-photos'
test('published city views satisfy the required 2026 acquisition and geographic evidence',()=>{
  for (const [city,photo] of Object.entries(CITY_PHOTOS)) {
    assert.equal(new Date(photo.capturedAt).getUTCFullYear(),2026)
    if (photo.kind === 'landscape') {
      assert.equal(city,'Mountain House')
      assert.match(photo.caption,/west of Mountain House/)
      assert.match(photo.source,/4iNQdT4mDLc$/)
      assert.equal(photo.licenseUrl,'https://unsplash.com/license')
      assert.match(photo.dateNote,/does not state the capture date/)
    } else {
      if (city === 'Tracy') {
        assert.match(photo.caption,/Ninth Street, Tracy · July 8, 2026/)
        assert.match(photo.source,/pKey=2915180395489942$/)
      } else {
        assert.equal(city, 'Lathrop')
        assert.match(photo.caption,/Harlan Road area, Lathrop · March 23, 2026/)
        assert.match(photo.source,/8bcd4554-6401-4965-a9f4-f7ca121d24fa$/)
      }
      assert.equal(photo.license,'CC BY-SA 4.0')
      assert.ok(photo.imagePoint.latitude>photo.bbox[1] && photo.imagePoint.latitude<photo.bbox[3])
      assert.ok(photo.imagePoint.longitude>photo.bbox[0] && photo.imagePoint.longitude<photo.bbox[2])
    }
    for(const width of [800,1600])assert.ok(existsSync(`public/images/cities/${photo.file}-${width}.webp`))
    if (photo.kind === 'landscape') continue
    const lon=city==='Lathrop' ? -121.29258 : -121.4252
    const lat=city==='Lathrop' ? 37.81918 : 37.7397
    assert.ok(photo.bbox[0]<lon&&photo.bbox[2]>lon&&photo.bbox[1]<lat&&photo.bbox[3]>lat)
  }
})
