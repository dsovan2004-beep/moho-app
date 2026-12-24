import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createClient} from '@supabase/supabase-js'
import {outsideCoverage,regionalDirectoryFilter} from '../lib/directory-scope'

test('regional view includes the four city locations and only explicitly checked outside providers',()=>{
 const id='506350d5-c30a-4d63-8dc7-efcb24f76b9f'
 const filter=regionalDirectoryFilter([id,id])
 assert.equal(filter,`city.in.("Mountain House","Tracy","Lathrop","Manteca"),id.in.(${id})`)
 for(const city of ['San Jose','Santa Clara','Sunnyvale','Brentwood']) assert.ok(!filter.includes(city))
})
test('missing or malformed coverage IDs cannot broaden the regional filter',()=>{
 const base='city.in.("Mountain House","Tracy","Lathrop","Manteca")'
 assert.equal(regionalDirectoryFilter([]),base)
 assert.equal(regionalDirectoryFilter(['bad),city.neq.null',null,123,'506350d5-c30a-4d63-8dc7-efcb24f76b9f?city=San+Jose']),base)
})

test('coverage lookup asks only for covered listings based outside the selected cities',async()=>{
 const urls:URL[]=[]
 const db=createClient('https://fixture.supabase.co','fixture',{global:{fetch:(async(url:any)=>{urls.push(new URL(String(url)));return Response.json([])}) as typeof fetch}})
 await outsideCoverage(db,['Mountain House','Tracy'])
 await outsideCoverage(db,['Lathrop'])
 const [region,single]=urls.map(url=>url.searchParams)
 assert.equal(region.get('select'),'business_id,businesses!inner(city)')
 assert.equal(region.get('service_areas'),'ov.{Mountain House,Tracy}')
 assert.equal(region.get('businesses.city'),'not.in.("Mountain House","Tracy")')
 assert.equal(single.get('businesses.city'),'not.in.("Lathrop")')
})
