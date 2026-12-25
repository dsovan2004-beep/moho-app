import {test} from 'node:test'
import assert from 'node:assert/strict'
import {directoryMetric} from '../lib/directory-metrics'
import {POST} from '../app/api/directory-events/route'
const sample={businessId:'62c08daa-f23a-4b04-9b43-0042d9838837',city:'Tracy',event:'call_click',test:true}
test('interaction events strictly separate test signals and reject private/arbitrary fields',()=>{
 assert.deepEqual(directoryMetric(sample),sample)
 for(const invalid of [{...sample,email:'private@example.test'},{...sample,event:'inquiry'},{...sample,city:'San Jose'},{...sample,businessId:'bad'},{...sample,test:'false'},{...sample,search:'private query'}])assert.equal(directoryMetric(invalid),null)
 assert.equal(directoryMetric({...sample,city:null,event:'listing_view'})?.event,'listing_view')
 assert.equal(directoryMetric({...sample,event:'directions_click'})?.event,'directions_click')
})
test('interaction endpoint rejects cross-origin and malformed payloads before database/logging',async()=>{
 const req=(body:unknown,origin='https://evil.example')=>new Request('https://www.moholocal.com/api/directory-events',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify(body)})
 assert.equal((await POST(req(sample))).status,403)
 assert.equal((await POST(req({...sample,phone:'private'},'https://www.moholocal.com'))).status,400)
 assert.equal((await POST(req({...sample,extra:'x'.repeat(17000)},'https://www.moholocal.com'))).status,413)
})
