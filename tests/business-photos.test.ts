import {test} from 'node:test'
import assert from 'node:assert/strict'
import {checkBusinessPhotoFiles,checkBusinessLogoFiles,businessLogoCaption,logoBounds,isJpeg,businessPhotoTarget} from '../lib/business-photos'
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
test('logo intake takes exactly one supported file and builds a valid description',()=>{
 const file={type:'image/png',size:35751}
 assert.doesNotThrow(()=>checkBusinessLogoFiles([file]))
 for(const files of [[],[file,file],[{type:'image/svg+xml',size:2000}]])assert.throws(()=>checkBusinessLogoFiles(files))
 for(const name of ['A','Liquid Solutions Inc','x'.repeat(400)]){const n=businessLogoCaption(name).length;assert.ok(n>=5&&n<=250)}
})
test('logo trimming finds artwork inside white margins and leaves other images alone',()=>{
 const image=(paint:(x:number,y:number)=>number)=>{const d=new Uint8ClampedArray(10*8*4);for(let i=0;i<80;i++)d.fill(paint(i%10,Math.floor(i/10)),i*4,i*4+4);return d}
 assert.deepEqual(logoBounds(image((x,y)=>x>=2&&x<=7&&y>=3&&y<=4?20:255),10,8),{x:2,y:3,width:6,height:2})
 assert.equal(logoBounds(image(()=>255),10,8),null)
 assert.equal(logoBounds(image(()=>40),10,8),null)
})
