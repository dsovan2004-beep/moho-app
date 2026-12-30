import {test} from 'node:test'
import assert from 'node:assert/strict'

test('scrolling by itself and faked input do not count as a person',async()=>{
  const target=new EventTarget(),scope=globalThis as any,keep=scope.window
  scope.window=target
  try {
    const {whenPersonSeen}=await import('../lib/person-signal')
    let seen=0
    whenPersonSeen(()=>{seen++})
    for(const name of ['scroll','load','pointermove','click','keydown'])target.dispatchEvent(new Event(name))
    assert.equal(seen,0)
  } finally {scope.window=keep}
})
test('automated browsers are recognised and ordinary phones are not',async()=>{
  const {isAutomatedBrowser:auto}=await import('../lib/person-signal')
  for(const userAgent of ['Mozilla/5.0 (compatible; Googlebot/2.1)','Mozilla/5.0 (Linux; Android 5.0) (compatible; Bytespider; spider-feedback@bytedance.com)','Mozilla/5.0 (compatible; bingbot/2.0)','Mozilla/5.0 (compatible; GPTBot/1.2)','Mozilla/5.0 HeadlessChrome/150.0','facebookexternalhit/1.1','Mozilla/5.0 (Macintosh) Claude/20.3 Chrome/156.0'])assert.equal(auto({userAgent}),true,userAgent)
  assert.equal(auto({webdriver:true,userAgent:'Mozilla/5.0 Chrome/156.0'}),true)
  for(const userAgent of ['Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 Version/19.1 Mobile/15E148 Safari/604.1','Mozilla/5.0 (Linux; Android 14; CUBOT X70) Chrome/156.0 Mobile Safari/537.36','Mozilla/5.0 (iPhone) [FBAN/FBIOS;FBAV/500.0]',''])assert.equal(auto({webdriver:false,userAgent}),false,userAgent)
})
