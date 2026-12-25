import {test} from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {BADGE_STYLES,BADGE_TEXT,badgeCode,type BadgeStyle} from '../lib/listing-badge'
const id='506350d5-c30a-4d63-8dc7-efcb24f76b9f'
const styles=Object.keys(BADGE_STYLES) as BadgeStyle[]
test('badge code links only to the public listing and is marked nofollow',()=>{
 for(const style of styles) {
  const code=badgeCode(id,style)!
  assert.deepEqual(code.match(/https?:[^"]+/g),[`https://www.moholocal.com/business/${id}`])
  assert.match(code,/^<a [^>]*rel="nofollow"/)
 }
 for(const invalid of ['bad',`${id}"><script>`,null]) assert.equal(badgeCode(invalid,'dark'),null)
})
test('badge loads nothing on the owner’s website and claims only a listing',()=>{
 for(const style of styles) {
  const code=badgeCode(id,style)!
  assert.doesNotMatch(code,/<script|<img|<iframe|<link|url\(|\son\w+=|utm_/i)
  assert.equal(code.replace(/<[^>]+>/g,''),BADGE_TEXT)
  assert.ok(existsSync(`public${BADGE_STYLES[style].image}`))
 }
 assert.doesNotMatch(BADGE_TEXT,/best|top|trusted|verified|rated/i)
})
