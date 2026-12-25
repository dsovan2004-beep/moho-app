import {existsSync,readFileSync} from 'node:fs'
import {categoryFromSlug,categoryRedirect} from '../lib/category-pages'
import {servicePageFromSlugs} from '../lib/service-pages'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BEST_GUIDES,cityMealGuides,filledMealGuides,isMealGuide,mealGuide,mealGuideMetadata,servesMeal} from '../lib/meal-guides'

const slugs=Object.keys(BEST_GUIDES)
test('every meal guide has its page, and pages use only their own guide',()=>{
  for(const slug of slugs) {
    const file=new URL(`../app/${slug}/page.tsx`,import.meta.url)
    assert.ok(existsSync(file),slug)
    assert.deepEqual([...readFileSync(file,'utf8').matchAll(/'(best-[a-z-]+)'|"(best-[a-z-]+)"/g)].map(m=>m[1]??m[2]),[slug,slug])
  }
})
test('city food pages cover the four cities once each, without clashing with other pages',()=>{
  const all=['Mountain House','Tracy','Lathrop','Manteca'].flatMap(cityMealGuides)
  assert.equal(new Set(all.map(g=>g.city.name+g.meal)).size,all.length)
  assert.ok(isMealGuide('tracy/mexican-food'));assert.ok(isMealGuide('lathrop/pizza'))
  for(const slug of ['tracy/pizza','tracy/lunch','brentwood/pizza','tracy/constructor','constructor']) assert.equal(isMealGuide(slug),false)
  for(const {slug} of all) if(slug.includes('/')) {const [city,key]=slug.split('/');assert.equal(categoryFromSlug(key),null);assert.equal(categoryRedirect(key,true),null);assert.equal(servicePageFromSlugs(city,key),null)}
})
test('a food page is linked only when three restaurants in that city match',()=>{
  const row=(name:string,city='Tracy')=>({name,city,description:''})
  const rows=[row('Taqueria A'),row('Taqueria B'),row('Tacos C'),row('Pho D'),row('Pho E'),row('Pho F','Manteca')]
  assert.deepEqual(filledMealGuides('Tracy',rows).filter(g=>/food/.test(g.meal)).map(g=>[g.path,g.count]),[['/tracy/mexican-food',3]])
})
test('titles state a real count and never call a place the best',()=>{
  const m=mealGuideMetadata('best-brunch-manteca',6,['Alpha Cafe','Beta Diner'])
  assert.equal(m.title,'Brunch in Manteca, CA: 6 Local Places | MoHoLocal')
  assert.equal(m.alternates.canonical,'https://www.moholocal.com/best-brunch-manteca')
  assert.match(m.description,/Alpha Cafe and Beta Diner/)
  for(const slug of slugs) assert.doesNotMatch(JSON.stringify([mealGuideMetadata(slug,5,['A','B']).title,mealGuide(slug).heading]),/best|top/i)
})
test('a thin guide stays out of Google while a failed read never removes one',()=>{
  assert.deepEqual(mealGuideMetadata('best-pizza-tracy',2,['A','B']).robots,{index:false,follow:true})
  const failed=mealGuideMetadata('best-pizza-tracy',null)
  assert.ok(!('robots' in failed))
  assert.doesNotMatch(failed.title+failed.description,/null|undefined/)
})
test('listings match on whole words in the name, description or checked tags',()=>{
  const row=(name:string,description='',service_tags:string[]=[])=>({name,description,listing_checks:[{checked_at:'2026-12-20T00:00:00Z',source_url:'',checked_fields:[],service_areas:[],service_tags,scope_note:''}]})
  assert.ok(servesMeal(row('Waffle Shop'),'breakfast'))
  assert.ok(servesMeal(row('Central',"Espresso and pastries"),'coffee'))
  assert.ok(servesMeal(row('Main Street Grub','',['pizza']),'pizza'))
  assert.ok(!servesMeal(row('Suburban Table','Wrapped in a phone case'),'lunch'))
  assert.ok(!servesMeal(row('Steamboat','Teak tables'),'coffee'))
  assert.ok(servesMeal({name:'Café Uno',description:null},'coffee'))
})
