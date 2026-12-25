import {test} from 'node:test'
import assert from 'node:assert/strict'
import {shortlistShare,shortlistFromPath} from '../lib/shortlist-share'
import {businessShareUrl,directoryShareUrl,facebookShareUrl} from '../lib/share-links'
import {shareImage} from '../lib/share-image'
import {existsSync} from 'node:fs'
test('all four cities receive stable public city/service routes with no arbitrary search state',()=>{
 for(const city of ['Mountain House','Tracy','Lathrop','Manteca']) {
  const share=shortlistShare(city,'window-cleaning')!
  assert.equal(new URL(share.url).search,'')
  assert.ok(share.title.includes(city))
  assert.equal(share.service?.category,'Home Services')
  assert.match(share.description,/not a quality endorsement/)
  assert.ok(share.text.endsWith(share.url))
 }
 assert.equal(shortlistShare('Manteca')?.path,'/shortlists/manteca')
})
test('unknown/retired cities and services cannot silently broaden a shared shortlist',()=>{
 for(const city of ['All Cities','San Jose','Brentwood','unknown'])assert.equal(shortlistShare(city),null)
 assert.equal(shortlistShare('Tracy','unknown'),null)
 assert.equal(shortlistFromPath('manteca',['window-cleaning','extra']),null)
 assert.equal(shortlistFromPath('unknown'),null)
 assert.equal(shortlistFromPath('manteca',['pest-control'])?.service?.tag,'pest control')
})
test('Facebook links carry only a public MoHoLocal address',()=>{
 for(const page of [directoryShareUrl('Tracy','plumbing'),directoryShareUrl('All Cities'),directoryShareUrl('Tracy','unknown'),businessShareUrl('00000000-0000-4000-8000-000000000001','Mountain House')!]) {
  const link=new URL(facebookShareUrl(page))
  assert.equal(link.origin+link.pathname,'https://www.facebook.com/sharer/sharer.php')
  assert.deepEqual([...link.searchParams],[['u',page]])
  assert.equal(new URL(page).origin,'https://www.moholocal.com')
 }
 assert.equal(directoryShareUrl('All Cities'),'https://www.moholocal.com/directory')
 assert.equal(directoryShareUrl('Lathrop'),shortlistShare('Lathrop')!.url)
})
test('every shared link has a picture on file, and unknown cities get the four-city one',()=>{
 const urls=['Mountain House','Tracy','Lathrop','Manteca','Service area only',undefined].map(city=>shareImage(city).url)
 assert.equal(new Set(urls).size,5)
 assert.equal(urls[4],urls[5])
 for(const url of urls)assert.ok(existsSync('public'+new URL(url).pathname),url)
})
