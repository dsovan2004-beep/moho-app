import {test} from 'node:test'
import assert from 'node:assert/strict'
import {listsOpen,openShare} from '../lib/open-days'
import {localNumbers} from '../lib/local-numbers'
test('weekend and late openings come only from readable listed hours',()=>{
  const at=(hours:string|null)=>(['Saturday','Sunday','late'] as const).map(when=>listsOpen({hours},when))
  assert.deepEqual(at('Mon-Fri 9am-5pm; Sat 9am-1pm; Sun closed'),[true,false,false])
  assert.deepEqual(at('Mon-Sun 11am-10pm'),[true,true,true])
  assert.deepEqual(at('Mon-Thu 11am-9pm; Fri-Sat 5pm-2am'),[true,false,true])
  for(const hours of [null,'','Call for hours']) assert.deepEqual(at(hours),[null,null,null])
  assert.deepEqual(openShare([{hours:'Mon-Sun 9am-5pm'},{hours:'Mon-Fri 9am-5pm'},{hours:null}],'Sunday'),{open:1,known:2})
})
test('shares need at least ten listings with hours',()=>{
  const row=(category:string,hours:string|null)=>({city:'Tracy',category,hours})
  const n=localNumbers([...Array(5).fill(row('Retail','Mon-Sun 9am-5pm')),...Array(5).fill(row('Retail','Mon-Fri 9am-5pm')),row('Retail',null),row('Education','Mon-Fri 9am-5pm')])
  const tracy=n.cities.find(c=>c.name==='Tracy')!
  assert.deepEqual([tracy.listings,tracy.withHours,tracy.sunday],[12,11,45])
  assert.deepEqual(n.categories.map(c=>c.name),['Retail'])
  assert.equal(n.cities.find(c=>c.name==='Lathrop')!.sunday,null)
})
