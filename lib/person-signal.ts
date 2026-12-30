// Tells a person using the page apart from software that only loads it.
// Nothing here is stored or sent: it only decides whether a listing view is counted.
const INPUTS=['pointerdown','pointermove','touchstart','wheel','keydown'] as const
// Browsers that name themselves as automated, plus the assistant browser used to check this site.
// Cubot is a phone brand, so "ubot" alone is not a match.
const AUTOMATED=/(?:^|[^u])bot\b|crawl|spider|slurp|headless|lighthouse|pagespeed|prerender|facebookexternalhit|phantomjs|\bClaude\//i
export function isAutomatedBrowser(nav:{webdriver?:boolean;userAgent?:string}) {
  return nav.webdriver===true||AUTOMATED.test(nav.userAgent??'')
}
let seen=false
const waiting=new Set<()=>void>()
function onInput(event:Event) {
  // Scripts can fake these events; the browser marks those as untrusted.
  if(!event.isTrusted)return
  seen=true
  for(const name of INPUTS)window.removeEventListener(name,onInput,true)
  for(const run of [...waiting])run()
  waiting.clear()
}
// Listening from the first card or listing means someone who tapped through to a listing already counts there.
if(typeof window!=='undefined')for(const name of INPUTS)window.addEventListener(name,onInput,{capture:true,passive:true})
export function whenPersonSeen(run:()=>void) {
  if(seen) {run();return ()=>{}}
  waiting.add(run)
  return ()=>{waiting.delete(run)}
}
