import {existsSync,readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {sitemapStaticPaths,sitemapXml,SITEMAP_CITY_SLUGS} from '../lib/sitemap'
test('sitemap static URLs cover four current cities and exclude retired/utility routes',()=>{
  assert.deepEqual(SITEMAP_CITY_SLUGS.sort(),['lathrop','manteca','mountain-house','tracy'])
  const paths=sitemapStaticPaths()
  for(const city of SITEMAP_CITY_SLUGS) assert.ok(paths.includes(`/${city}/home-services`))
  assert.ok(paths.includes('/classes'));assert.ok(paths.includes('/discover'))
  assert.ok(paths.includes('/events?city=Mountain+House'));assert.ok(paths.includes('/lathrop/pet-services'))
  assert.ok(paths.includes('/free-help?city=Tracy'));assert.ok(paths.includes('/school-kids?city=Mountain+House'))
  // Boards join the live sitemap only while they have something to show.
  for(const board of ['/community','/lost-and-found','/lost-items']) assert.ok(!paths.includes(board))
  assert.ok(paths.every(p=>!/^\/best|brentwood|san-jose|santa-clara|sunnyvale|submit|admin|messages|my-requests/.test(p)))
})
test('sitemap escapes XML, deduplicates and only emits date-shaped lastmod',()=>{
  const xml=sitemapXml([{path:'/events?city=Tracy&month=11',updated_at:'2026-11-08T12:00:00Z'},{path:'/events?city=Tracy&month=11'},{path:'/directory',updated_at:'<bad>'}])
  assert.match(xml,/Tracy&amp;month/);assert.equal((xml.match(/<url>/g)??[]).length,2)
  assert.match(xml,/<lastmod>2026-11-08<\/lastmod>/);assert.doesNotMatch(xml,/<bad>/)
})

test('no static sitemap asset shadows the live catalog route',()=>{
  assert.equal(existsSync(new URL('../public/sitemap.xml',import.meta.url)),false)
})

test('the sitemap is read live, so new listings do not wait for a release',()=>{
  assert.match(readFileSync(new URL('../app/sitemap.xml/route.ts',import.meta.url),'utf8'),/^export const dynamic='force-dynamic'$/m)
})
