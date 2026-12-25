// ── Ask MoHo — Query Parser + Retrieval Engine ───────────────────────────────
//
// Three-stage pipeline:
//   1. parseQuery()   — extract city, intent, category, time range from raw text
//   2. fetchAskResults() — parallel Supabase queries across businesses/events/posts
//   3. Results returned as typed arrays → rendered by app/ask/page.tsx
//
// No external LLM required. Intent routing is deterministic keyword matching.
// Designed so that swapping in an LLM-powered parser in v2 is a one-function change.

import { getSupabaseClient } from './supabase'
import { RELAUNCH_CITY_NAMES } from './cities'
import { directoryTextSearch } from './directory-search'
import { directoryHref } from './directory-filters'
import { outsideCoverage, regionalDirectoryFilter } from './directory-scope'
import { serviceSearchTag } from './services'
import { understandRequest } from './local-request'

// ── City detection ────────────────────────────────────────────────────────────

const CITY_KEYWORDS: Array<{ kw: string; city: string }> = [
  { kw: 'mountain house', city: 'Mountain House' },
  { kw: 'mountain-house', city: 'Mountain House' },
  { kw: 'mtn house',      city: 'Mountain House' },
  { kw: 'tracy',          city: 'Tracy' },
  { kw: 'lathrop',        city: 'Lathrop' },
  { kw: 'manteca',        city: 'Manteca' },
]

// ── What the resident is looking for ─────────────────────────────────────────

// Only words that mean a whole category select one. Anything more specific
// ("dentist", "halal") must match the listing itself, so a category's
// unrelated businesses are never shown as an answer.
const CATEGORY_WORDS: Record<string, string> = {
  restaurant: 'Restaurants', food: 'Restaurants', eat: 'Restaurants', dining: 'Restaurants',
  beauty: 'Beauty & Spa', automotive: 'Automotive', realtor: 'Real Estate', retail: 'Retail',
  shop: 'Retail', store: 'Retail', shopping: 'Retail',
}

const FILLER = new Set(('a an and any are around at best business businesses can city do does find for from get good great '
  + 'have help i in is list listing listings local looking me my near nearby need now of on open or our place places '
  + 'please provider recommend recommended service services show some that the there to today tonight tomorrow top upcoming want '
  + 'week weekend what whats where which who with 209').split(' '))

const singular = (word: string) => word.length > 3 && /[^s]s$/.test(word) ? word.slice(0, -1) : word

// ── Event intent signals ──────────────────────────────────────────────────────

const EVENT_SIGNALS = [
  'happening', 'events', 'event', "what's on", 'whats on', 'activities',
  'things to do', 'this weekend', 'tonight', 'this week', 'next week',
  'farmers market', 'festival', 'concert', 'show', 'class', 'workshop',
  'storytime', 'community event', 'fair', 'going on',
]

// ── Community intent signals ──────────────────────────────────────────────────

const COMMUNITY_SIGNALS = [
  'asking', 'residents', 'neighbors', 'neighbours', 'community', 'posts',
  'talking about', 'recommendations', 'for sale', 'jobs', 'questions',
  'what are people', 'local talk', 'neighborhood', 'neighbourhood',
]

// ── Time range detection ──────────────────────────────────────────────────────

function getTimeRange(lower: string): { start: string; end: string } {
  const now = new Date()
  const DAY = 86_400_000

  if (lower.includes('today') || lower.includes('tonight')) {
    const start = new Date(now); start.setHours(0, 0, 0, 0)
    const end   = new Date(now); end.setHours(23, 59, 59, 999)
    return { start: start.toISOString(), end: end.toISOString() }
  }

  if (lower.includes('this weekend') || lower.includes('weekend')) {
    const daysToSat = (6 - now.getDay() + 7) % 7 || 7
    const sat = new Date(now.getTime() + daysToSat * DAY); sat.setHours(0, 0, 0, 0)
    const sun = new Date(sat.getTime() + DAY);              sun.setHours(23, 59, 59, 999)
    return { start: sat.toISOString(), end: sun.toISOString() }
  }

  if (lower.includes('next week')) {
    const start = new Date(now.getTime() + 7  * DAY); start.setHours(0, 0, 0, 0)
    const end   = new Date(now.getTime() + 14 * DAY); end.setHours(23, 59, 59, 999)
    return { start: start.toISOString(), end: end.toISOString() }
  }

  if (lower.includes('this week')) {
    const start = new Date(now); start.setHours(0, 0, 0, 0)
    const end   = new Date(now.getTime() + 7 * DAY); end.setHours(23, 59, 59, 999)
    return { start: start.toISOString(), end: end.toISOString() }
  }

  // Default: next 30 days of upcoming events
  const start = new Date(now); start.setHours(0, 0, 0, 0)
  const end   = new Date(now.getTime() + 30 * DAY)
  return { start: start.toISOString(), end: end.toISOString() }
}

// ── Parsed query type ─────────────────────────────────────────────────────────

export interface ParsedQuery {
  original:   string
  city:       string | null
  intent:     'events' | 'businesses' | 'community' | 'mixed'
  category:   string | null      // canonical business category
  terms:      string[]           // specific words a listing must match
  serviceTag: string | null      // exact checked service, e.g. "plumbing"
  label?:     string             // set when a full sentence was read as one need
  timeRange:  { start: string; end: string }
  timeLabel:  string             // human-readable: "this weekend", "today", "next 30 days"
}

// ── Main parser ───────────────────────────────────────────────────────────────

export function parseQuery(raw: string): ParsedQuery {
  const lower = raw.trim().toLowerCase()

  // City
  let city: string | null = null
  for (const { kw, city: c } of CITY_KEYWORDS) {
    if (lower.includes(kw)) { city = c; break }
  }

  // Subject: what is left once city, event/community phrases and filler are gone
  let subject = lower
  for (const phrase of [...CITY_KEYWORDS.map(c => c.kw), ...EVENT_SIGNALS, ...COMMUNITY_SIGNALS].sort((a, b) => b.length - a.length)) {
    subject = subject.replace(new RegExp(`(^|[^a-z])${phrase}(?=$|[^a-z])`, 'g'), '$1 ')
  }
  const words = subject.replace(/[^\p{L}\p{N}\s'-]/gu, ' ').split(/\s+/).filter(w => w && !FILLER.has(w))
  const serviceTag = serviceSearchTag(words.join(' ')) ?? null
  let category: string | null = null
  const terms: string[] = []
  for (const word of words.map(singular)) {
    if (!serviceTag && !category && Object.hasOwn(CATEGORY_WORDS, word)) category = CATEGORY_WORDS[word]
    else if (!serviceTag) terms.push(word)
  }

  // Intent signals
  const hasEvent     = EVENT_SIGNALS.some(s => lower.includes(s))
  const hasCommunity = COMMUNITY_SIGNALS.some(s => lower.includes(s))
  // Leftover words next to an event question ("with kids") describe the event.
  const hasBusiness  = serviceTag !== null || category !== null || (!hasEvent && !hasCommunity)

  let intent: ParsedQuery['intent'] = 'mixed'
  if (hasEvent && !hasCommunity && !hasBusiness)      intent = 'events'
  else if (hasCommunity && !hasEvent && !hasBusiness) intent = 'community'
  else if (hasBusiness && !hasEvent && !hasCommunity) intent = 'businesses'

  // Time
  const timeRange = getTimeRange(lower)
  let timeLabel = 'upcoming'
  if (lower.includes('today') || lower.includes('tonight')) timeLabel = 'today'
  else if (lower.includes('this weekend') || lower.includes('weekend')) timeLabel = 'this weekend'
  else if (lower.includes('next week')) timeLabel = 'next week'
  else if (lower.includes('this week')) timeLabel = 'this week'

  return { original: raw.trim(), city, intent, category, terms, serviceTag, timeRange, timeLabel }
}

// ── Result types ──────────────────────────────────────────────────────────────

export interface AskBusiness {
  id: string; name: string; city: string; category: string
  rating: number | null; review_count: number | null
  address: string | null; phone: string | null; description: string | null
}

export interface AskEvent {
  id: string; title: string; city: string; location: string | null
  start_date: string; category: string | null; source_url: string | null; image_url: string | null
}

export interface AskPost {
  id: string; title: string; city: string; category: string
  author_name: string; created_at: string; content: string | null
}

export interface AskResult {
  businesses: AskBusiness[]
  events:     AskEvent[]
  posts:      AskPost[]
  parsed:     ParsedQuery
}

// ── Retrieval ─────────────────────────────────────────────────────────────────

// A sentence such as "anyone know an honest plumber" has words no listing contains.
// Read it as one need, but only after its literal words found no business.
export function readAsRequest(parsed: ParsedQuery): ParsedQuery | null {
  const need = parsed.serviceTag ? null : understandRequest(parsed.original)
  return need && { ...parsed, city: need.city ?? parsed.city, category: need.category ?? null, label: need.label,
    serviceTag: need.tag ?? null, terms: need.search ? [need.search] : [] }
}

export async function fetchAskResults(parsed: ParsedQuery): Promise<AskResult> {
  const result = await fetchParsed(parsed)
  if (result.businesses.length || (parsed.intent !== 'businesses' && parsed.intent !== 'mixed')) return result
  const request = readAsRequest(parsed)
  if (!request) return result
  const reread = await fetchParsed({ ...request, intent: 'businesses' })
  return reread.businesses.length ? { ...result, businesses: reread.businesses, parsed: request } : result
}

async function fetchParsed(parsed: ParsedQuery): Promise<AskResult> {
  const supabase = getSupabaseClient()
  const { city, intent, category, terms, serviceTag, timeRange } = parsed

  const wantEvents    = intent === 'events'    || intent === 'mixed'
  const wantBiz       = intent === 'businesses' || intent === 'mixed'
  const wantCommunity = intent === 'community'  || intent === 'mixed'

  const [evRes, bizRes, postRes] = await Promise.allSettled([

    // ── Events ────────────────────────────────────────────────────────────────
    wantEvents
      ? (() => {
          let q = supabase
            .from('events')
            .select('id, title, city, location, start_date, category, source_url, image_url')
            .eq('ingestion_status', 'approved')
            .gte('start_date', timeRange.start)
            .lte('start_date', timeRange.end)
            .order('start_date', { ascending: true })
            .limit(5)
          q = city ? q.eq('city', city) : q.in('city', [...RELAUNCH_CITY_NAMES])
          return q
        })()
      : Promise.resolve({ data: [] as AskEvent[], error: null }),

    // ── Businesses ────────────────────────────────────────────────────────────
    wantBiz
      ? (async () => {
          const cities = city ? [city] : RELAUNCH_CITY_NAMES
          const covered = await outsideCoverage(supabase, cities)
          if (covered.error) throw covered.error
          const coveredIds = (covered.data ?? []).map(row => row.business_id)
          let q = supabase
            .from('businesses')
            .select('id, name, city, category, rating, review_count, address, phone, description')
            .eq('status', 'approved')
            .eq('verified', true)
            .or(city ? [`city.eq."${city}"`, ...(coveredIds.length ? [`id.in.(${coveredIds.join(',')})`] : [])].join(',')
              : regionalDirectoryFilter(coveredIds))
            .order('name')
            .limit(5)
          if (serviceTag) {
            let checks = supabase.from('listing_checks').select('business_id').contains('service_tags', [serviceTag])
            if (city) checks = checks.contains('service_areas', [city])
            const matching = await checks
            if (matching.error) throw matching.error
            const ids = (matching.data ?? []).map(row => row.business_id)
            q = q.in('id', ids.length ? ids : ['00000000-0000-0000-0000-000000000000'])
          }
          if (category) q = q.eq('category', category)
          for (const term of terms) {
            const { filter } = directoryTextSearch(term)
            if (filter) q = q.or(filter)
          }
          return q
        })()
      : Promise.resolve({ data: [] as AskBusiness[], error: null }),

    // ── Community posts ───────────────────────────────────────────────────────
    wantCommunity
      ? (() => {
          let q = supabase
            .from('community_posts')
            .select('id, title, city, category, author_name, created_at, content')
            .neq('status', 'flagged')
            .neq('status', 'removed')
            .order('created_at', { ascending: false })
            .limit(5)
          if (city) q = q.eq('city', city)
          return q
        })()
      : Promise.resolve({ data: [] as AskPost[], error: null }),
  ])

  return {
    events:     evRes.status === 'fulfilled'   ? ((evRes.value.data   ?? []) as AskEvent[])    : [],
    businesses: bizRes.status === 'fulfilled'  ? ((bizRes.value.data  ?? []) as AskBusiness[]) : [],
    posts:      postRes.status === 'fulfilled' ? ((postRes.value.data ?? []) as AskPost[])      : [],
    parsed,
  }
}

// ── Context label helpers (used in UI) ───────────────────────────────────────

export function eventHeading(parsed: ParsedQuery): string {
  const city = parsed.city ?? 'the 209'
  const time = parsed.timeLabel
  return `📅 Events in ${city} — ${time}`
}

export function bizHeading(parsed: ParsedQuery): string {
  const city = parsed.city ?? 'the 209'
  const what = parsed.label ?? parsed.serviceTag ?? ([...parsed.terms, parsed.category?.toLowerCase()].filter(Boolean).join(' ') || 'local businesses')
  return `🏢 ${what.charAt(0).toUpperCase()}${what.slice(1)} in ${city}`
}

export function askDirectoryHref(parsed: ParsedQuery): string {
  return directoryHref({ city: parsed.city ?? 'All Cities', category: parsed.category ?? 'All',
    query: parsed.serviceTag ?? parsed.terms.join(' '), sort: '' })
}

export function communityHeading(parsed: ParsedQuery): string {
  const city = parsed.city ?? 'the 209'
  return `💬 What ${city} residents are saying`
}
