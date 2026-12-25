'use client'

import ResidentOutcome from '@/app/components/ResidentOutcome'
import { PUBLIC_BUSINESS_COLUMNS } from '@/lib/supabase'

import { useState, useEffect, useRef } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { getSupabaseClient, type Business } from '@/lib/supabase'
import { CITIES as CITY_LIST, CITY_BY_NAME, RELAUNCH_CITY_NAMES } from '@/lib/cities'
import Link from 'next/link'
import ListingEvidence from '@/app/components/ListingEvidence'
import { CHECK_COLUMNS, checkDate } from '@/lib/listing-evidence'
import { serviceForCategory, serviceSearchTag } from '@/lib/services'
import { directoryHref } from '@/lib/directory-filters'
import { directorySearchFilter, directoryTextSearch, normalizeSearchApostrophes, searchTagCandidates } from '@/lib/directory-search'
import { serviceAndCity, understandRequest, type LocalRequest } from '@/lib/local-request'
import BusinessLink from '@/app/components/BusinessLink'
import BusinessContactActions from '@/app/components/BusinessContactActions'
import DirectoryServices from '@/app/components/DirectoryServices'
import ChildcareGuidance from '@/app/components/ChildcareGuidance'
import ShortlistShare from '@/app/components/ShortlistShare'
import DirectoryEmptyState from '@/app/components/DirectoryEmptyState'
import { outsideCoverage, regionalDirectoryFilter } from '@/lib/directory-scope'
import SponsoredSpotlight from '@/app/components/SponsoredSpotlight'

const PAGE_SIZE = 20

const CATEGORIES = [
  { key: 'All',               emoji: '🗂️' },
  { key: 'Restaurants',       emoji: '🍽️' },
  { key: 'Health & Wellness', emoji: '🏥' },
  { key: 'Home Services',     emoji: '🔧' },
  { key: 'Pet Services',      emoji: '🐾' },
  { key: 'Beauty & Spa',      emoji: '💇' },
  { key: 'Automotive',        emoji: '🚗' },
  { key: 'Education',         emoji: '🏫' },
  { key: 'Real Estate',       emoji: '🏠' },
  { key: 'Retail',            emoji: '🛍️' },
]

function getCategoryEmoji(cat: string): string {
  const c = cat.toLowerCase()
  if (c.includes('restaurant') || c.includes('food') || c.includes('dining')) return '🍽️'
  if (c.includes('health') || c.includes('medical') || c.includes('doctor') || c.includes('dental') || c.includes('wellness')) return '🏥'
  if (c.includes('beauty') || c.includes('salon') || c.includes('spa') || c.includes('hair')) return '💇'
  if (c.includes('retail') || c.includes('shop') || c.includes('store')) return '🛍️'
  if (c.includes('edu') || c.includes('school') || c.includes('tutor') || c.includes('child')) return '🏫'
  if (c.includes('auto') || c.includes('car') || c.includes('vehicle')) return '🚗'
  if (c.includes('real estate') || c.includes('housing')) return '🏠'
  if (c.includes('home') || c.includes('plumb') || c.includes('electric') || c.includes('repair')) return '🔧'
  if (c.includes('pet')) return '🐾'
  if (c.includes('financial') || c.includes('bank') || c.includes('insurance')) return '💰'
  if (c.includes('legal') || c.includes('law')) return '⚖️'
  if (c.includes('tech') || c.includes('it ') || c.includes('software')) return '💻'
  return '🏢'
}

// Relaunch choices; legacy explicit city URLs remain readable.
const CITIES = ['All Cities', ...RELAUNCH_CITY_NAMES]

// Sort options (only visible when no search query — relevance is automatic when searching)
const SORT_OPTIONS = [
  { value: 'rating', label: '⭐ Top Rated' },
  { value: 'name',   label: '🔤 A–Z'       },
  { value: 'newest', label: '🆕 Newest approved' },
]

// ── Client-side relevance sort ────────────────────────────────────────────────
// Tier 0: name starts with query       (strongest signal)
// Tier 1: name contains query          (name match)
// Tier 2: category contains query      (category match)
// Tier 3: everything else (description/city/address match)
// Within each tier: secondary sort by rating DESC
function sortByRelevance(bizs: Business[], q: string): Business[] {
  const lower = normalizeSearchApostrophes(q).toLowerCase().replace(/\s+/g, ' ').trim()
  return [...bizs].sort((a, b) => {
    const tier = (biz: Business): number => {
      const name = normalizeSearchApostrophes(biz.name).toLowerCase()
      if (name.startsWith(lower))                    return 0
      if (name.includes(lower))                      return 1
      if (biz.category.toLowerCase().includes(lower)) return 2
      if (normalizeSearchApostrophes(biz.description ?? '').toLowerCase().includes(lower)) return 3
      return 4
    }
    const tDiff = tier(a) - tier(b)
    if (tDiff !== 0) return tDiff
    return (b.rating ?? 0) - (a.rating ?? 0)
  })
}

// ── Star rating ───────────────────────────────────────────────────────────────
function StarRating({ rating }: { rating?: number | null }) {
  if (rating == null || rating <= 0) return null
  const full = Math.floor(rating)
  return (
    <span className="flex items-center gap-0.5 text-amber-400 text-sm">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>{i < full ? '★' : '☆'}</span>
      ))}
      <span className="text-gray-500 text-xs ml-1">({rating.toFixed(1)})</span>
    </span>
  )
}

// ── Business card ─────────────────────────────────────────────────────────────
function BusinessCard({ biz, activeCategory, city, service, returnTo, showApprovalDate }: { biz: Business; activeCategory: string; city: string; service?: string; returnTo: string; showApprovalDate?: boolean }) {
  // Category chip: amber highlight when the active filter matches this business's category
  const catChip = activeCategory !== 'All' && biz.category === activeCategory
    ? 'bg-amber-50 text-amber-800 border border-amber-200'
    : 'bg-gray-100 text-gray-700'

  return (
    <div className="group flex gap-4 bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
      {/* Thumbnail — links to detail page */}
      <BusinessLink id={biz.id} city={city} service={service} returnTo={returnTo} className="hidden sm:flex shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-blue-50 items-center justify-center">
        {biz.image_url ? (
          <img src={biz.image_url} alt={biz.name} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <span className="text-3xl">{getCategoryEmoji(biz.category)}</span>
        )}
      </BusinessLink>

      <div className="flex-1 min-w-0">
        {/* Resident name first; owner actions follow contact details */}
        <div className="flex items-start justify-between gap-2">
          <BusinessLink id={biz.id} city={city} service={service} returnTo={returnTo} className="min-w-0 min-h-11 flex flex-1 items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
            <span aria-hidden="true" className="sm:hidden flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f0f4ec] text-2xl">{getCategoryEmoji(biz.category)}</span>
            <h3 className="font-bold text-gray-900 group-hover:text-blue-700 transition leading-snug break-words">
              {biz.name}
            </h3>
          </BusinessLink>
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Category chip — hidden on xs to prevent squeezing the name; visible sm+ */}
            <span className={`hidden sm:inline text-xs font-medium px-2 py-0.5 rounded-full ${catChip}`}>
              {biz.category}
            </span>
          </div>
        </div>

        {(biz.review_count ?? 0) > 0 && <StarRating rating={biz.rating} />}

        {biz.description && (
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{biz.description}</p>
        )}

        {/* Contact row — phone + website clickable directly from list */}
        <div className="flex items-center gap-3 mt-2 flex-wrap">
          <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${CITY_BY_NAME[biz.city]?.chip ?? 'bg-gray-100 text-gray-600'}`}>
            📍 {biz.city === 'Service area only' ? 'Office location not listed' : `Located in ${biz.city}`}
          </span>
          {biz.address && (
            <span className="text-xs text-gray-400 truncate max-w-[160px]">{biz.address}</span>
          )}
        </div>

        {showApprovalDate && <p className="mt-2 text-xs text-slate-600">{biz.verified_at ? `Recorded approval · ${checkDate(biz.verified_at)}` : `Record created · ${checkDate(biz.created_at)} (approval date unavailable)`}</p>}
        <ListingEvidence check={biz.listing_checks} compact />

        <BusinessContactActions businessId={biz.id} city={city} businessName={biz.name} phone={biz.phone} website={biz.website} compact />
        <div className="mt-2 flex flex-wrap gap-x-4 border-t border-slate-100 pt-1">
          <Link href={`/report-listing/${biz.id}?${new URLSearchParams({city})}`} aria-label={`Suggest a correction for ${biz.name}`} className="inline-flex min-h-11 items-center text-xs font-semibold text-slate-600 underline underline-offset-4 hover:text-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]">Suggest a correction</Link>
          {!biz.claimed && <Link href={`/claim-listing/${biz.id}`} aria-label={`Claim listing for ${biz.name}`} className="inline-flex min-h-11 items-center text-xs font-semibold text-slate-600 underline underline-offset-4 hover:text-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]">Own this business? Claim listing</Link>}
        </div>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function DirectoryBrowser({initialCity,initialCategory,initialService}: {initialCity?:string;initialCategory?:string;initialService?:string}) {
  const searchParams = useSearchParams()
  const router = useRouter()

  const requestedCity = initialCity ?? searchParams.get('city') ?? 'All Cities'
  const city = requestedCity === 'All Cities' || CITY_LIST.some(c => c.name === requestedCity) ? requestedCity : 'All Cities'
  const category = initialCategory ?? searchParams.get('category') ?? 'All'
  const service = serviceForCategory(initialService ?? searchParams.get('service'), category)
  const query    = searchParams.get('q')        ?? ''
  const sortBy   = searchParams.get('sort')     ?? 'name'

  const [businesses, setBusinesses] = useState<Business[]>([])
  const [loadError, setLoadError] = useState(false)
  const [loadMoreError, setLoadMoreError] = useState(false)
  const [total, setTotal] = useState(0)
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [understood, setUnderstood] = useState<LocalRequest | null>(null)
  const [searchInput, setSearchInput] = useState(query)
  const fetchSequence = useRef(0)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Refetch whenever any filter/sort/query changes (URL-driven)
  useEffect(() => {
    setOffset(0)
    setBusinesses([])
    fetchPage(0, true)
    setSearchInput(query)
    return () => { fetchSequence.current++; if (debounceRef.current) clearTimeout(debounceRef.current) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city, category, query, sortBy, service?.key])

  // Instant debounced search — push to URL 300ms after user stops typing
  function handleSearchInput(value: string) {
    setSearchInput(value)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      const params = new URLSearchParams()
      params.set('city', city)
      params.set('category', category)
      if (service) params.set('service',service.key)
      if (value.trim()) {
        params.set('q', value.trim())
      } else {
        params.set('sort', sortBy)
      }
      router.push(`/directory?${params.toString()}`)
    }, 300)
  }

  // Builds one page of results. Returns null when a newer search has replaced this one.
  async function loadListings(from: number, requestId: number, shownCity: string, text: string, exactTag?: string, needCategory?: string) {
    const supabase = getSupabaseClient()
    const failed = { data: null, count: null, error: true as const }

    let req = supabase
      .from('businesses')
      .select(`${PUBLIC_BUSINESS_COLUMNS},listing_checks(${CHECK_COLUMNS})`, { count: 'exact' })
      .eq('status', 'approved')
      .eq('verified', true)
      .range(from, from + PAGE_SIZE - 1)

    if (shownCity === 'All Cities') {
      const {data: regionalChecks,error: regionalError}=await outsideCoverage(supabase,RELAUNCH_CITY_NAMES)
      if (requestId !== fetchSequence.current) return null
      if (regionalError) return failed
      req=req.or(regionalDirectoryFilter((regionalChecks ?? []).map(row=>row.business_id)))
    } else {
      const { data: checks, error: checkError } = await outsideCoverage(supabase,[shownCity])
      if (requestId !== fetchSequence.current) return null
      if (checkError) return failed
      const ids = (checks ?? []).map(row => row.business_id).filter(id => /^[0-9a-f-]{36}$/i.test(id))
      req = ids.length ? req.or(`city.eq."${shownCity}",id.in.(${ids.join(',')})`) : req.eq('city', shownCity)
    }
    // A category the resident chose wins over the one their words suggest.
    const shownCategory = category !== 'All' ? category : needCategory
    if (shownCategory) req = req.eq('category', shownCategory)
    for (const requiredTag of [service?.tag, text ? undefined : exactTag]) {
      if (!requiredTag) continue
      let checked = supabase.from('listing_checks').select('business_id').contains('service_tags', [requiredTag])
      if (shownCity !== 'All Cities') checked = checked.contains('service_areas', [shownCity])
      const {data: matching, error: matchError} = await checked
      if (requestId !== fetchSequence.current) return null
      if (matchError) return failed
      const ids = (matching ?? []).map(row => row.business_id)
      req = req.in('id',ids.length ? ids : ['00000000-0000-0000-0000-000000000000'])
    }

    const safeQuery = directoryTextSearch(text).term
    if (safeQuery) {
      // Job terms and checked tags also match dated service evidence, retaining every existing filter.
      const tag = exactTag ?? serviceSearchTag(safeQuery)
      let evidence = supabase.from('listing_checks').select('business_id')
        .overlaps('service_tags',[...new Set([...(tag ? [tag] : []),...searchTagCandidates(text)])])
      if (shownCity !== 'All Cities') evidence=evidence.contains('service_areas',[shownCity])
      const {data:matches,error:searchError}=await evidence
      if (requestId !== fetchSequence.current) return null
      if (searchError) return failed
      const evidenceIds=(matches??[]).map(row=>row.business_id).filter(id=>/^[0-9a-f-]{36}$/i.test(id))
      req=req.or(directorySearchFilter(text)+(evidenceIds.length?`,id.in.(${evidenceIds.join(',')})`:''))
    }
    if (query || sortBy === 'name') {
      // Searches are fetched alphabetically; relevance re-sort happens client-side below
      req = req.order('name', { ascending: true })
    } else if (sortBy === 'newest') {
      req = req.order('verified_at', { ascending: false, nullsFirst: false })
               .order('created_at', { ascending: false, nullsFirst: false })
    } else {
      // Default — Top Rated: rating DESC (nulls last), then name ASC
      req = req.order('rating', { ascending: false, nullsFirst: false })
               .order('name',   { ascending: true })
    }

    // Deterministic tie-breaker prevents tied rows crossing page boundaries.
    const { data, count, error } = await req.order('id', { ascending: true })
    if (requestId !== fetchSequence.current) return null
    return error ? failed : { data: (data ?? []) as Business[], count: count ?? 0, error: false as const }
  }

  async function fetchPage(from: number, reset = false) {
    const requestId = ++fetchSequence.current
    if (reset) { setLoading(true); setLoadError(false); setLoadMoreError(false); setUnderstood(null) }
    else { setLoadingMore(true) }

    // "plumber tracy" names a service and a city outright. Later pages keep the first page's reading.
    const exact = serviceAndCity(query)
    let reading = reset ? exact : understood
    const asRequest = (need: LocalRequest) => loadListings(from, requestId, need.city ?? city, need.search ?? '', need.tag, need.category)
    let page = reading && !exact ? await asRequest(reading)
      : await loadListings(from, requestId, exact?.city ?? city, query, exact?.tag)
    if (page && !page.error && reset && !exact && query && page.count === 0) {
      // Nothing has those words: read it the way a neighbor would mean it.
      const need = understandRequest(query)
      if (need) {
        const matches = await asRequest(need)
        if (!matches) return
        if (matches.error || matches.count > 0) { page = matches; reading = need }
      }
    }
    if (!page) return
    if (page.error) {
      if (reset) setLoadError(true)
      else setLoadMoreError(true)
      setLoading(false)
      setLoadingMore(false)
      return
    }
    setLoadError(false)
    setLoadMoreError(false)
    // Rank by the words that were actually searched; a checked service list stays A–Z.
    const ranked = exact || !reading ? query : reading.search
    const listings = ranked ? sortByRelevance(page.data, ranked) : page.data

    setUnderstood(reading)
    setBusinesses(prev => reset ? listings : [...prev, ...listings])
    setTotal(page.count)
    setOffset(from + listings.length)
    setLoading(false)
    setLoadingMore(false)
  }

  function handleLoadMore() { fetchPage(offset) }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (debounceRef.current) clearTimeout(debounceRef.current)
    const params = new URLSearchParams()
    params.set('city', city)
    params.set('category', category)
      if (service) params.set('service',service.key)
    if (searchInput.trim()) {
      params.set('q', searchInput.trim())
    } else {
      params.set('sort', sortBy)
    }
    router.push(`/directory?${params.toString()}`)
  }

  function clearSearch(event: React.MouseEvent<HTMLButtonElement>) {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    setSearchInput('')
    event.currentTarget.form?.querySelector('input')?.focus()
    router.push(directoryHref({city,category,service:service?.key,query,sort:sortBy}, {query:''}))
  }

  function filterUrl(newCity: string, newCat: string) {
    return directoryHref({city,category,service:service?.key,query,sort:sortBy}, {city:newCity,category:newCat})
  }

  function sortUrl(newSort: string) {
    return directoryHref({city,category,service:service?.key,query,sort:sortBy}, {sort:newSort})
  }

  const filters = { city, category, service: service?.key, query, sort: sortBy }
  const hasMore = businesses.length < total

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
      <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 break-words">{service ? `${service.label}${city === 'All Cities' ? ' across our four cities' : ` in ${city}`}` : 'Find your local help'}</h1>
        <p className="text-sm sm:text-base text-gray-500 mt-1">Find services across our four cities. Confirm your exact job and service address directly.</p>
      </div>

      {loadError && <p role="alert" className="mb-5 bg-amber-50 border border-amber-300 p-4 rounded-xl">We couldn't load these listings. <button onClick={() => fetchPage(0, true)} className="inline-flex min-h-11 items-center font-bold underline">Try again</button></p>}
      {/* ── Mobile: search + filter chips ── */}
      <div className="lg:hidden mb-4 space-y-3">
        {/* Mobile search bar */}
        <form onSubmit={handleSearch} className="relative">
          <input
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            value={searchInput}
            onChange={(e) => handleSearchInput(e.target.value)}
            aria-label="Search businesses"
            placeholder="What do you need help with?"
            className="[&::-webkit-search-cancel-button]:hidden w-full border border-gray-200 rounded-xl pl-4 pr-24 min-h-11 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {searchInput.length > 0 && <button type="button" onClick={clearSearch} aria-label="Clear search text" title="Clear search text" className="absolute right-11 top-1/2 min-h-11 min-w-11 -translate-y-1/2 inline-flex items-center justify-center rounded-lg text-slate-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"><span aria-hidden="true">✕</span></button>}
          <button
            type="submit"
            aria-label="Search"
            className="absolute right-0 top-1/2 min-h-11 min-w-11 inline-flex items-center justify-center -translate-y-1/2 text-gray-400 hover:text-blue-700 transition"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1 0 6.5 6.5a7.5 7.5 0 0 0 10.15 10.15z" />
            </svg>
          </button>
        </form>

        <details className="rounded-xl border border-slate-200 bg-white px-3">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]">
            Filters · {city === 'All Cities' ? 'All four cities' : city}{category !== 'All' ? ` · ${category}` : ''}{!query && sortBy === 'newest' ? ' · Newest' : ''}
          </summary>
          <div className="space-y-3 border-t border-slate-100 py-3">
            <div>
              <label htmlFor="mobile-directory-city" className="mb-1 block text-sm font-semibold text-slate-700">City served</label>
              <select id="mobile-directory-city" value={city} onChange={event=>router.push(filterUrl(event.target.value,category))} className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base text-slate-800 focus-visible:ring-2 focus-visible:ring-[#19352d]">
                {!CITIES.includes(city as typeof CITIES[number]) && <option value={city}>{city}</option>}
                {CITIES.map(c=><option key={c} value={c}>{c === 'All Cities' ? 'All four cities' : c}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="mobile-directory-category" className="mb-1 block text-sm font-semibold text-slate-700">Category</label>
              <select id="mobile-directory-category" value={category} onChange={event=>router.push(filterUrl(city,event.target.value))} className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base text-slate-800 focus-visible:ring-2 focus-visible:ring-[#19352d]">
                {!CATEGORIES.some(item=>item.key===category) && <option value={category}>{category}</option>}
                {CATEGORIES.map(({key,emoji})=><option key={key} value={key}>{emoji} {key === 'All' ? 'All categories' : key}</option>)}
              </select>
            </div>
            {query ? <p className="text-sm text-slate-600">Sorted by search relevance</p> : <div>
              <label htmlFor="mobile-directory-sort" className="mb-1 block text-sm font-semibold text-slate-700">Sort results</label>
              <select id="mobile-directory-sort" value={SORT_OPTIONS.some(option=>option.value===sortBy) ? sortBy : 'rating'} onChange={event=>router.push(sortUrl(event.target.value))} className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base text-slate-800 focus-visible:ring-2 focus-visible:ring-[#19352d]">
                {SORT_OPTIONS.map(option=><option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </div>}
          </div>
        </details>
      </div>

      {!query && sortBy === 'newest' && <p className="mb-4 text-sm text-slate-600">Newest uses recorded approval dates. Legacy listings without that date follow by record creation date. A website recheck does not change this order.</p>}

      <DirectoryServices city={city} selected={service?.key} />
      {service && <div className="bg-[#f0f4ec] border border-[#dce5d5] p-4 rounded-xl mb-5"><p className="font-semibold">{service.label} · website-checked shortlist</p><p className="text-sm text-slate-600 mt-1">Dated website checks for this service and city. Confirm your job and availability directly; this is not a quality endorsement.</p><Link className="inline-flex min-h-11 items-center mt-2 text-sm underline" href={`/directory?${new URLSearchParams({city,category:service.category})}`}>Browse all {service.category.toLowerCase()} listings →</Link></div>}

      {(service?.key === 'pet-sitting' || service?.key === 'dog-walking') && <details className="mb-5 rounded-xl border border-slate-200 bg-white px-4">
        <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-[#19352d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">What to ask before booking pet care</summary>
        <ul className="list-disc space-y-2 pb-4 pl-5 text-sm leading-relaxed text-slate-700">
          <li>Confirm your neighborhood, dates and whether care is at your home or the sitter’s.</li>
          <li>Discuss your pets, visit or walk length, and any care needs.</li>
          <li>Ask about a meet-and-greet, the full quote including travel or holiday fees, and cancellation terms.</li>
          <li>Arrange home access privately after choosing a provider; do not post keys, access codes or travel plans publicly.</li>
        </ul>
      </details>}

      {(service?.key === 'moving' || service?.key === 'moving-labor') && <p className="mb-5 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">{service.key === 'moving-labor' ? 'Moving labor covers help such as loading and unloading; a truck or transport is not established by this listing.' : 'Confirm whether the mover provides a truck, transport, packing or loading help for your exact route.'} Confirm dates, total charges and any required credentials directly.</p>}
      <ChildcareGuidance serviceKey={service?.key} city={city} />

      <div className="flex flex-col lg:flex-row gap-6">

        {/* ── Sidebar Filters (desktop) ── */}
        <aside className="hidden lg:block lg:w-56 shrink-0 space-y-4">

          {/* Search */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1 block">
              Search
            </label>
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => handleSearchInput(e.target.value)}
                aria-label="Search businesses"
                placeholder="What do you need help with?"
                className="w-full border border-gray-200 rounded-lg pl-3 pr-24 min-h-11 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {searchInput.length > 0 && <button type="button" onClick={clearSearch} aria-label="Clear search text" title="Clear search text" className="absolute right-11 top-1/2 min-h-11 min-w-11 -translate-y-1/2 inline-flex items-center justify-center rounded-lg text-slate-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"><span aria-hidden="true">✕</span></button>}
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-0 top-1/2 min-h-11 min-w-11 inline-flex items-center justify-center -translate-y-1/2 text-gray-400 hover:text-blue-700 transition"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1 0 6.5 6.5a7.5 7.5 0 0 0 10.15 10.15z" />
                </svg>
              </button>
            </form>
          </div>

          {/* Sort — hidden when query is active (relevance sort is automatic) */}
          {!query && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Sort By</p>
              <div className="flex flex-col gap-1">
                {SORT_OPTIONS.map(({ value, label }) => (
                  <Link
                    key={value}
                    href={sortUrl(value)}
                    className={`inline-flex min-h-11 items-center text-sm px-3 py-1.5 rounded-lg transition font-medium ${
                      sortBy === value
                        ? 'bg-blue-700 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* City Filter */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">City</p>
            <div className="flex flex-col gap-1">
              {CITIES.map((c) => (
                <Link
                  key={c}
                  href={filterUrl(c, category)}
                  className={`inline-flex min-h-11 items-center text-sm px-3 py-1.5 rounded-lg transition font-medium ${
                    city === c
                      ? 'bg-blue-700 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {c === 'All Cities' ? 'All four cities' : c}
                </Link>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Category</p>
            <div className="flex flex-col gap-1">
              {CATEGORIES.map(({ key, emoji }) => (
                <Link
                  key={key}
                  href={filterUrl(city, key)}
                  className={`inline-flex min-h-11 items-center text-sm px-3 py-1.5 rounded-lg transition font-medium ${
                    category === key
                      ? 'bg-blue-700 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {emoji} {key}
                </Link>
              ))}
            </div>
          </div>
        </aside>

        {/* ── Listings ── */}
        <div className="flex-1 min-w-0">

          {/* Active filter chips */}
          {(city !== 'All Cities' || category !== 'All' || service || query) && (
            <div className={`${category === 'All' && !service && !query ? 'hidden lg:flex' : 'flex'} flex-wrap gap-2 mb-3`}>
              {city !== 'All Cities' && (
                <Link
                  aria-label={`Remove city filter: ${city}`}
                  href={filterUrl('All Cities', category)}
                  className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
                >
                  📍 {city} <span className="ml-0.5 opacity-60">✕</span>
                </Link>
              )}
              {category !== 'All' && (
                <Link
                  aria-label={`Remove category filter: ${category}`}
                  href={filterUrl(city, 'All')}
                  className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
                >
                  {CATEGORIES.find(c => c.key === category)?.emoji ?? '📂'} {category} <span className="ml-0.5 opacity-60">✕</span>
                </Link>
              )}
              {service && <Link href={directoryHref(filters, {service:null})} aria-label={`Remove service filter: ${service.label}`} className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 hover:bg-emerald-200">{service.label}<span aria-hidden="true"> ✕</span></Link>}
              {query && (
                <Link
                  aria-label={`Remove search term: ${query}`}
                  href={directoryHref(filters, {query:null})}
                  className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
                >
                  🔍 &ldquo;{query}&rdquo; <span className="ml-0.5 opacity-60">✕</span>
                </Link>
              )}
              <Link
                href="/directory"
                className="inline-flex min-h-11 items-center text-xs text-slate-600 hover:text-red-700 transition px-2 py-1"
              >
                Clear all
              </Link>
            </div>
          )}

          {/* Header row — stacks on mobile, side-by-side on sm+ */}
          <SponsoredSpotlight city={city} category={category} serviceKey={service?.key} query={query} />
          <div className="flex flex-row items-center justify-between gap-2 mb-4">
            <p role="status" aria-live="polite" className="min-w-0 text-sm text-gray-500">
              {loadError ? <span>Results unavailable</span> : loading ? (
                <span className="text-gray-400">Loading…</span>
              ) : query ? (
                <>
                  <span className="font-semibold text-gray-900">{total}</span>
                  {' '}result{total !== 1 ? 's' : ''} for{' '}
                  <span className="font-semibold text-gray-900">&ldquo;{query}&rdquo;</span>
                </>
              ) : (
                <>
                  Showing{' '}
                  <span className="font-semibold text-gray-900">{businesses.length}</span>
                  {' '}of{' '}
                  <span className="font-semibold text-gray-900">{total}</span>
                  {' '}businesses
                </>
              )}
            </p>
            <div className="flex gap-2 shrink-0">
              <Link
                href="/suggest-business"
                className="hidden sm:flex min-h-11 items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-xl border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-800 transition-all"
              >
                💡 Suggest
              </Link>
              <Link
                href="/submit-business"
                className="flex min-h-11 items-center gap-1.5 text-sm font-bold px-3 sm:px-4 py-2 rounded-xl transition-all whitespace-nowrap"
                style={{ backgroundColor: '#f59e0b', color: '#1e3a5f' }}
              >
                + <span className="hidden sm:inline">Submit a Business</span><span className="sm:hidden">Add Listing</span>
              </Link>
            </div>
          </div>

          {/* Relevance sort indicator */}
          {query && !loading && businesses.length > 0 && (
            <p className="text-sm text-slate-600 mb-3">
              {understood && <>Showing <strong className="font-semibold text-slate-900">{understood.label}</strong>{(understood.city ?? city) === 'All Cities' ? ' across our four cities' : ` for ${understood.city ?? city}`}, based on what you typed. </>}
              Matching listings — confirm your exact job and service address directly
            </p>
          )}

          {/* Business list */}
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 flex gap-4 animate-pulse">
                  <div className="shrink-0 w-20 h-20 rounded-lg bg-gray-100" />
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-4 bg-gray-100 rounded w-1/2" />
                    <div className="h-3 bg-gray-100 rounded w-3/4" />
                    <div className="h-3 bg-gray-100 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : loadError ? null : businesses.length === 0 ? (
            <DirectoryEmptyState filters={filters} />
          ) : (
            <>
              <div className="space-y-3">
                {businesses.map((biz) => (
                  <BusinessCard key={biz.id} biz={biz} activeCategory={category} city={understood?.city ?? city} service={service?.key} returnTo={directoryHref(filters)} showApprovalDate={!query && sortBy === 'newest'} />
                ))}
              </div>

              {loadMoreError && <div role="alert" aria-busy={loadingMore} className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-slate-800">
                <p className="font-semibold">Couldn’t load more listings. Your current results are still here.</p>
                <button type="button" onClick={handleLoadMore} disabled={loadingMore} className="mt-2 inline-flex min-h-11 items-center rounded-xl border border-slate-400 bg-white px-4 py-2 font-bold focus-visible:ring-2 focus-visible:ring-[#19352d]">{loadingMore ? 'Trying…' : 'Try loading more'}</button>
              </div>}

              {/* Load More */}
              {hasMore && !loadMoreError && (
                <div className="mt-6 text-center">
                  <button
                    type="button"
                    onClick={handleLoadMore}
                    disabled={loadingMore}
                    aria-busy={loadingMore}
                    className="text-sm font-bold px-8 py-3 rounded-xl transition hover:opacity-90 disabled:opacity-60"
                    style={{ backgroundColor: '#f59e0b', color: '#1e3a5f' }}
                  >
                    {loadingMore ? 'Loading…' : `Load More (${total - businesses.length} remaining)`}
                  </button>
                </div>
              )}

              {/* All loaded */}
              {!hasMore && total > PAGE_SIZE && (
                <p className="mt-6 text-center text-sm text-gray-400">
                  ✅ All {total} businesses loaded
                </p>
              )}
            </>
          )}
        </div>
      </div>
      <div className="mt-6"><ShortlistShare city={city} service={service?.key} /></div>
      <a href="#resident-outcome" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-[#19352d] underline">Already used the directory? Share an optional outcome</a>
      <ResidentOutcome city={city} />
    </div>
  )
}
