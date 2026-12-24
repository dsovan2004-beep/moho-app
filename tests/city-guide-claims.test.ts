import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'

const guides = readdirSync('app').filter((d) => d.startsWith('best-') && !d.includes('world-cup'))

test('city guides make no review, rating or neighbor-verification claims', () => {
  assert.equal(guides.length, 25)
  for (const guide of guides) {
    const source = readFileSync(`app/${guide}/page.tsx`, 'utf8')
    const copy = source.replace(".eq('verified', true)", '')
    assert.doesNotMatch(copy, /verified|top[- ]rated|trusted|community reviews|biz\.rating|review_count/i, guide)
    assert.match(source, /\.eq\('status', 'approved'\)/, guide)
    assert.match(source, /\.eq\('verified', true\)/, guide)
    assert.match(source, /\.order\('name'\)/, guide)
    assert.match(source, /isn&apos;t a ranking/, guide)
  }
})
