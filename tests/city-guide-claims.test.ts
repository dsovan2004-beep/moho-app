import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { BEST_GUIDES } from '../lib/meal-guides'
import { categoryFromSlug } from '../lib/category-pages'
import { servicePageFromSlugs } from '../lib/service-pages'

test('the shared guide page makes no review, rating or neighbor-verification claims', () => {
  const source = readFileSync('app/components/MealGuide.tsx', 'utf8')
  const copy = source.replace(".eq('verified', true)", '')
  assert.doesNotMatch(copy, /verified|top[- ]rated|trusted|community reviews|biz\.rating|review_count/i)
  assert.match(source, /\.eq\('status', 'approved'\)\.eq\('verified', true\)/)
  assert.match(source, /isn&apos;t a ranking/)
})

test('every other old "best" address leads to a real page for the same city', () => {
  const retired = readdirSync('app').filter(d => d.startsWith('best-') && !d.includes('world-cup') && !(d in BEST_GUIDES))
  assert.equal(retired.length, 14)
  for (const dir of retired) {
    const target = readFileSync(`app/${dir}/page.tsx`, 'utf8').match(/permanentRedirect\('\/([a-z-]+)\/([a-z-]+)'\)/)
    assert.ok(target, dir)
    assert.ok(dir.endsWith(`-${target[1]}`), dir)
    assert.ok(categoryFromSlug(target[2]) || servicePageFromSlugs(target[1], target[2]), dir)
  }
})
