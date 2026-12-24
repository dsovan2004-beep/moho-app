import {test} from 'node:test'
import assert from 'node:assert/strict'
import {checkBusinessPhotoFiles,isJpeg,businessPhotoTarget} from '../lib/business-photos'
test('admin photo intake accepts only exact listing targets',()=>{
 const id='00000000-0000-4000-8000-000000000010'
 assert.equal(businessPhotoTarget(id),id)
 assert.equal(businessPhotoTarget('https://www.moholocal.com/business/'+id),id)
 for(const url of ['https://evil.test/business/'+id,'https://www.moholocal.com/business/'+id+'?next=evil','javascript:alert(1)','/business/'+id])assert.equal(businessPhotoTarget(url),null)
})
import {safeReturnTo} from '../lib/auth-return'
test('owner photo login returns to an exact local listing, never an arbitrary destination',()=>{
 const path='/my-businesses/00000000-0000-4000-8000-000000000010'
 assert.equal(safeReturnTo(path),path)
 assert.equal(safeReturnTo('/my-businesses'),'/my-businesses')
 for(const value of ['//evil.test/my-businesses','https://evil.test',path+'?next=https://evil.test',path+'/../../admin','/my-businesses/not-a-uuid'])assert.equal(safeReturnTo(value),'/')
})
test('business photo selection rejects unsafe formats, empty files, oversized files and oversized batches',()=>{
 assert.doesNotThrow(()=>checkBusinessPhotoFiles([{type:'image/jpeg',size:2000},{type:'image/webp',size:5000}]))
 for(const files of [[],[{type:'image/svg+xml',size:2000}],[{type:'image/jpeg',size:0}],[{type:'image/jpeg',size:11*1024*1024}],Array.from({length:7},()=>({type:'image/png',size:100}))])assert.throws(()=>checkBusinessPhotoFiles(files))
})
test('public photo proxy rejects non-JPEG and truncated bytes',()=>{
 assert.equal(isJpeg(new Uint8Array([255,216,255,224,0,255,217])),true)
 assert.equal(isJpeg(new TextEncoder().encode('<svg onload="alert(1)"/>')),false)
 assert.equal(isJpeg(new Uint8Array([255,216,255,224])),false)
})
