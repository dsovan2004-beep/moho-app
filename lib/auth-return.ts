import {RELAUNCH_CITY_NAMES} from './cities'

export function outcomeReturnTo(city: string) {
  const allowed = RELAUNCH_CITY_NAMES.some(c=>c===city) ? city : 'All Cities'
  return `/directory?${new URLSearchParams({city:allowed})}#resident-outcome`
}

export function safeReturnTo(value: string | null): string {
  if (value === '/directory') return value
  if (value?.startsWith('/directory?') && value.length < 200) {
    const url = new URL(value, 'https://www.moholocal.com')
    const city = url.searchParams.get('city')
    if (url.pathname === '/directory' && url.hash === '#resident-outcome' &&
      [...url.searchParams.keys()].every(key=>key==='city') && url.searchParams.getAll('city').length===1 &&
      (city==='All Cities' || RELAUNCH_CITY_NAMES.some(c=>c===city))) return outcomeReturnTo(city!)
  }
  if (value?.startsWith('/submit?') && value.length<=1500) {
    const params=new URL(value,'https://www.moholocal.com').searchParams
    if ([...params.keys()].every(key=>['submission_type','business_id','city','title'].includes(key))) return `/submit?${params.toString()}`
  }
  if (value && /^\/business\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}#write-review$/i.test(value)) return value
  if (value === '/community' || value === '/profile' || value === '/submit' || value === '/submit-business' || value === '/my-requests' || value === '/my-businesses' || value === '/messages' || value === '/my-pet-reports' || value === '/share-pet-report') return value
  if (value && /^\/my-businesses\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)) return value
  if (value === '/lost-items/post' || (value?.startsWith('/lost-items/post?') && value.length < 200)) {
    const from = new URL(value, 'https://www.moholocal.com').searchParams
    const city = RELAUNCH_CITY_NAMES.find(name => name === from.get('city'))
    const status = ['lost', 'found'].find(name => name === from.get('status'))
    const params = new URLSearchParams({ ...(city ? { city } : {}), ...(status ? { status } : {}) })
    return `/lost-items/post${params.size ? `?${params}` : ''}`
  }
  if (value && /^\/(?:claim-listing|community|lost-and-found|lost-items)\/[0-9a-f-]{36}$/i.test(value)) return value
  return '/'
}

const RETURN_KEY = 'moho-auth-return'
const RETURN_LIFETIME = 24 * 60 * 60 * 1000

// An emailed link opens in a new tab, where this tab's session storage is empty, so the page to
// go back to is also kept in local storage for a day.
export function rememberReturn(next: string, session: Storage, local: Storage, now = Date.now()) {
  session.setItem(RETURN_KEY, next)
  local.setItem(RETURN_KEY, JSON.stringify({ next, at: now }))
}
export function recallReturn(session: Storage, local: Storage, now = Date.now()): string | null {
  const here = session.getItem(RETURN_KEY)
  if (here) return here
  try {
    const saved = JSON.parse(local.getItem(RETURN_KEY) ?? 'null') as { next?: unknown; at?: unknown } | null
    const fresh = typeof saved?.at === 'number' && now - saved.at < RETURN_LIFETIME
    return fresh && typeof saved?.next === 'string' ? saved.next : null
  } catch { return null }
}
export function forgetReturn(session: Storage, local: Storage) {
  session.removeItem(RETURN_KEY)
  local.removeItem(RETURN_KEY)
}
