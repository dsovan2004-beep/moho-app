import {test} from 'node:test'
import assert from 'node:assert/strict'
import {MIN_INDEXED_PROVIDERS,SERVICE_PAGES,serviceDirectoryHref,countServiceProviders,servicePageFromSlugs,servicePageMetadata,servicePagePath,serviceHeading,serviceProviders} from '../lib/service-pages'
import {CATEGORY_BY_SLUG,categoryFromSlug,categoryMetadata,categoryRedirect} from '../lib/category-pages'
import {directoryMetadata} from '../lib/directory-metadata'

const plumbing=servicePageFromSlugs('tracy','plumbing')!
test('service pages exist only for the four current cities and known services',()=>{
  assert.equal(plumbing.city.name,'Tracy')
  for(const [city,service] of [['brentwood','plumbing'],['san-jose','plumbing'],['tracy','constructor'],['tracy','restaurants'],['nowhere','plumbing']]) assert.equal(servicePageFromSlugs(city,service),null)
  assert.equal(servicePagePath('Mountain House','pet-sitting'),'/mountain-house/pet-sitting')
  assert.equal(servicePagePath('Brentwood','plumbing'),null)
})
test('every service has a heading and no service address collides with a category',()=>{
  assert.equal(new Set(SERVICE_PAGES.map(item=>item.key)).size,SERVICE_PAGES.length)
  for(const service of SERVICE_PAGES) {
    assert.ok(serviceProviders(service).length>3)
    assert.equal(categoryFromSlug(service.key),null)
    assert.equal(categoryRedirect(service.key,true),null)
  }
})
test('thin service pages stay out of Google while a failed read never removes a page',()=>{
  const names=['A Plumbing','B Plumbing','C Plumbing']
  const full=servicePageMetadata(plumbing.city,plumbing.service,MIN_INDEXED_PROVIDERS,names)
  assert.equal(full.title,'Plumbers Serving Tracy, CA: 3 to Compare | MoHoLocal')
  assert.equal(full.alternates.canonical,'https://www.moholocal.com/tracy/plumbing')
  assert.ok(!('robots' in full))
  assert.deepEqual(servicePageMetadata(plumbing.city,plumbing.service,MIN_INDEXED_PROVIDERS-1,names).robots,{index:false,follow:true})
  const failed=servicePageMetadata(plumbing.city,plumbing.service,null)
  assert.ok(!('robots' in failed))
  assert.doesNotMatch(failed.title+failed.description,/null|undefined|\d/)
})
test('provider counts need the city, the service tag and the category, once per business',()=>{
  const row=(id:string,service_areas:string[],service_tags:string[],category='Home Services')=>({business_id:id,service_areas,service_tags,businesses:{category}})
  const counts=countServiceProviders([row('a',['Tracy','Lathrop'],['plumbing']),row('a',['Tracy'],['plumbing']),row('b',['Tracy'],['plumbing'],'Retail'),row('c',['near Tracy'],['plumbing']),row('d',['Tracy'],['house cleaning'])])
  assert.equal(counts.get('/tracy/plumbing'),1)
  assert.equal(counts.get('/lathrop/plumbing'),1)
  assert.equal(counts.get('/tracy/house-cleaning'),1)
  assert.equal(counts.has('/manteca/plumbing'),false)
})
test('old category spellings lead to one address, without service pages outside the four cities',()=>{
  assert.equal(categoryRedirect('plumbers',true),'plumbing')
  assert.equal(categoryRedirect('plumbers',false),'home-services')
  assert.equal(categoryRedirect('daycares',false),'education')
  assert.equal(categoryRedirect('health-and-wellness',false),'health-wellness')
  assert.equal(categoryRedirect('constructor',true),null)
  for(const slug of Object.keys(CATEGORY_BY_SLUG)) assert.equal(categoryRedirect(slug,true),null)
})
test('category titles state a real count and fall back when listings are few or unread',()=>{
  const m=categoryMetadata('Manteca','manteca','Restaurants','restaurants',['Alpha','Beta','Gamma'])
  assert.equal(m.title,'Restaurants in Manteca, CA: 3 Local Listings | MoHoLocal')
  assert.match(m.description,/3 listings for Manteca, from Alpha to Gamma/)
  for(const names of [null,[],['Alpha']]) assert.equal(categoryMetadata('Manteca','manteca','Restaurants','restaurants',names).title,'Restaurants in Manteca, CA | MoHoLocal')
})
test('a filtered directory view points to the matching service page',()=>{
  assert.equal(directoryMetadata({city:'Tracy',category:'Home Services',service:'plumbing',sort:'name'}).alternates?.canonical,'https://www.moholocal.com/tracy/plumbing')
  assert.equal(directoryMetadata({service:'plumbing'}).alternates?.canonical,'https://www.moholocal.com/directory?service=plumbing')
})
test('headings read naturally for services and for people',()=>{
  const heading=(key:string)=>serviceHeading(servicePageFromSlugs('lathrop',key)!.service,'Lathrop')
  assert.equal(heading('handyman'),'Handyman Services for Lathrop')
  assert.equal(heading('plumbing'),'Plumbers serving Lathrop')
  assert.equal(heading('pet-boarding'),'Dog & Pet Boarding for Lathrop')
})
test('everyday needs count each business once and keep older listings reachable',()=>{
  const row=(id:string,service_tags:string[],category='Beauty & Spa')=>({business_id:id,service_areas:['Tracy'],service_tags,businesses:{category}})
  const counts=countServiceProviders([row('a',['haircuts','hair salon']),row('b',['barber']),row('c',['haircuts'],'Pet Services')])
  assert.equal(counts.get('/tracy/haircuts'),2)
  assert.equal(counts.get('/tracy/barbers'),1)
  const page=(key:string)=>servicePageFromSlugs('tracy',key)!.service
  assert.equal(serviceDirectoryHref(page('dentists'),'Tracy'),'/directory?city=Tracy&category=Health+%26+Wellness&q=dentist')
  assert.equal(serviceDirectoryHref(page('plumbing'),'Tracy'),'/directory?city=Tracy&category=Home+Services&service=plumbing')
})
test('a need filed under two categories counts both and searches across them',()=>{
  const row=(id:string,category:string)=>({business_id:id,service_areas:['Manteca'],service_tags:['massage'],businesses:{category}})
  assert.equal(countServiceProviders([row('a','Health & Wellness'),row('b','Beauty & Spa'),row('c','Retail')]).get('/manteca/massage'),2)
  assert.equal(serviceDirectoryHref(servicePageFromSlugs('manteca','massage')!.service,'Manteca'),'/directory?city=Manteca&q=massage')
})
