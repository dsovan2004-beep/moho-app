'use client'

import ResidentOutcome from '@/app/components/ResidentOutcome'
import { PUBLIC_BUSINESS_COLUMNS } from '@/lib/supabase'

import { useState, useEffect, useRef } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { getSupabaseClient, type Business } from '@/lib/supabase'
import { CITIES as CITY_LIST, RELAUNCH_CITY_NAMES } from '@/lib/cities'
import Link from 'next/link'
import { CHECK_COLUMNS, checkDate } from '@/lib/listing-evidence'
import { SERVICE_CHOICES, serviceForCategory, serviceSearchTag, serviceTerms } from '@/lib/services'
import { directoryHref } from '@/lib/directory-filters'
import { anyTermFilter, directorySearchFilter, directoryTextSearch, matchesNeed, searchTagCandidates, withoutStrayLetters } from '@/lib/directory-search'
import { serviceAndCity, splitCity, understandRequest, wholeNeed, type LocalRequest } from '@/lib/local-request'
import { languageOnly, spokenRequest, type SpokenRequest } from '@/lib/spoken-language'
import { searchHelp } from '@/lib/search-help'
import { correctedSearch } from '@/lib/search-suggestion'
import SearchHelp from '@/app/components/SearchHelp'
import BusinessCard from '@/app/components/BusinessCard'
import DirectoryServices from '@/app/components/DirectoryServices'
import ChildcareGuidance from '@/app/components/ChildcareGuidance'
import FacebookShare from '@/app/components/FacebookShare'
import { directoryShareUrl } from '@/lib/share-links'
import ShortlistShare from '@/app/components/ShortlistShare'
import DirectoryEmptyState from '@/app/components/DirectoryEmptyState'
import OrderNote from '@/app/components/OrderNote'
import { ORDER_COLUMNS, localOrder, type OrderRow } from '@/lib/listing-order'
import { outsideCoverage, regionalDirectoryFilter } from '@/lib/directory-scope'
import SponsoredSpotlight from '@/app/components/SponsoredSpotlight'

const PAGE_SIZE = 20
const FEW_RESULTS = 5
const LISTING_COLUMNS = `${PUBLIC_BUSINESS_COLUMNS},listing_checks(${CHECK_COLUMNS})`
type ListingPage = { data: Business[]; count: number; next: number; order?: string[]; error: false } | { data: null; count: null; error: true }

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

// Relaunch choices; legacy explicit city URLs remain readable.
const CITIES = ['All Cities', ...RELAUNCH_CITY_NAMES]

// Sort options (only visible when no search query — relevance is automatic when searching)
const SORT_OPTIONS = [
  { value: 'local',  label: '📍 Local first' },
  { value: 'rating', label: '⭐ Top Rated' },
  { value: 'name',   label: '🔤 A–Z'       },
  { value: 'newest', label: '🆕 Newest approved' },
]

// ── Page ──────────────────────────────────────────────────────────────────────
export default function DirectoryBrowser({initialCity,initialCategory,initialService}: {initialCity?:string;initialCategory?:string;initialService?:string}) {
  const searchParams = useSearchParams()
  const router = useRouter()

  const requestedCity = initialCity ?? searchParams.get('city') ?? 'All Cities'
  const city = requestedCity === 'All Cities' || CITY_LIST.some(c => c.name === requestedCity) ? requestedCity : 'All Cities'
  const category = initialCategory ?? searchParams.get('category') ?? 'All'
  const service = serviceForCategory(initialService ?? searchParams.get('service'), category)
  const query    = searchParams.get('q')        ?? ''
  const sortBy   = searchParams.get('sort')     ?? 'local'

  const [businesses, setBusinesses] = useState<Business[]>([])
  const [loadError, setLoadError] = useState(false)
  const [loadMoreError, setLoadMoreError] = useState(false)
  const [total, setTotal] = useState(0)
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [understood, setUnderstood] = useState<LocalRequest | null>(null)
  const [nearby, setNearby] = useState(false)
  const [corrected, setCorrected] = useState<string | null>(null)
  const [unspoken, setUnspoken] = useState<string | null>(null)
  const [searchInput, setSearchInput] = useState(query)
  const fetchSequence = useRef(0)
  const orderRef = useRef<string[] | undefined>(undefined)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const help = searchHelp(query, city)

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
  // Local first and searches are ordered across every match before paging; `order` carries
  // that list of IDs, so later pages continue it without repeats or gaps.
  async function loadIds(ids: string[], from: number, requestId: number): Promise<ListingPage | null> {
    const failed: ListingPage = { data: null, count: null, error: true }
    const supabase = getSupabaseClient()
    const stale = () => requestId !== fetchSequence.current
    const wanted = ids.slice(from, from + PAGE_SIZE)
    if (!wanted.length) return { data: [], count: ids.length, next: from, order: ids, error: false }
    const { data, error } = await supabase.from('businesses').select(LISTING_COLUMNS).eq('status', 'approved').eq('verified', true).in('id', wanted)
    if (stale()) return null
    if (error) return failed
    const found = new Map(((data ?? []) as unknown as Business[]).map(row => [row.id, row]))
    return { data: wanted.flatMap(id => found.get(id) ?? []), count: ids.length, next: from + wanted.length, order: ids, error: false }
  }

  async function loadListings(from: number, requestId: number, shownCity: string, text: string, exactTag?: string, needCategory?: string, need?: LocalRequest, spoken?: SpokenRequest): Promise<ListingPage | null> {
    const supabase = getSupabaseClient()
    const failed: ListingPage = { data: null, count: null, error: true }
    const stale = () => requestId !== fetchSequence.current
    const needTerms = need?.terms ?? []
    let checkedForNeed = new Set<string>()
    let checkedForText = new Set<string>()

    const pageOf = (ids: string[]) => loadIds(ids, from, requestId)

    const either: string[] = []
    const within: string[][] = []
    const regional = shownCity === 'All Cities'
    const { data: outside, error: outsideError } = await outsideCoverage(supabase, regional ? RELAUNCH_CITY_NAMES : [shownCity])
    if (stale()) return null
    if (outsideError) return failed
    const outsideIds = (outside ?? []).map(row => row.business_id as string).filter(id => /^[0-9a-f-]{36}$/i.test(id))
    if (regional) either.push(regionalDirectoryFilter(outsideIds))
    else either.push(`city.eq."${shownCity}"${outsideIds.length ? `,id.in.(${outsideIds.join(',')})` : ''}`)

    for (const requiredTag of [service?.tag, text ? undefined : exactTag]) {
      if (!requiredTag) continue
      let checked = supabase.from('listing_checks').select('business_id').contains('service_tags', [requiredTag])
      if (!regional) checked = checked.contains('service_areas', [shownCity])
      const { data: matching, error: matchError } = await checked
      if (stale()) return null
      if (matchError) return failed
      const ids = (matching ?? []).map(row => row.business_id as string)
      within.push(ids.length ? ids : ['00000000-0000-0000-0000-000000000000'])
    }

    if (spoken) {
      // Only businesses whose own page or listing says it: the checked label, or the words themselves.
      const [labels, texts] = await Promise.all([
        supabase.from('listing_checks').select('business_id').contains('service_tags', [spoken.tag]),
        supabase.from('businesses').select('id').eq('status', 'approved').eq('verified', true).or(anyTermFilter(spoken.terms)),
      ])
      if (stale()) return null
      if (labels.error || texts.error) return failed
      const ids = [...new Set([...(labels.data ?? []).map(row => row.business_id as string), ...(texts.data ?? []).map(row => row.id as string)])]
      within.push(ids.length ? ids : ['00000000-0000-0000-0000-000000000000'])
    }

    if (needTerms.length) {
      let evidenceIds: string[] = []
      if (need?.tags?.length) {
        let evidence = supabase.from('listing_checks').select('business_id').overlaps('service_tags', [...need.tags])
        if (!regional) evidence = evidence.contains('service_areas', [shownCity])
        const { data: matches, error: tagError } = await evidence
        if (stale()) return null
        if (tagError) return failed
        evidenceIds = (matches ?? []).map(row => row.business_id as string).filter(id => /^[0-9a-f-]{36}$/i.test(id))
      }
      checkedForNeed = new Set(evidenceIds)
      either.push(anyTermFilter(needTerms) + (evidenceIds.length ? `,id.in.(${evidenceIds.join(',')})` : ''))
    }

    const safeQuery = directoryTextSearch(text).term
    if (safeQuery) {
      // Job terms and checked tags also match dated service evidence, retaining every existing filter.
      const tag = exactTag ?? serviceSearchTag(safeQuery)
      let evidence = supabase.from('listing_checks').select('business_id')
        .overlaps('service_tags', [...new Set([...(tag ? [tag] : []), ...searchTagCandidates(text)])])
      if (!regional) evidence = evidence.contains('service_areas', [shownCity])
      const { data: matches, error: searchError } = await evidence
      if (stale()) return null
      if (searchError) return failed
      const evidenceIds = (matches ?? []).map(row => row.business_id as string).filter(id => /^[0-9a-f-]{36}$/i.test(id))
      checkedForText = new Set(evidenceIds)
      either.push(directorySearchFilter(text) + (evidenceIds.length ? `,id.in.(${evidenceIds.join(',')})` : ''))
    }

    // A category the resident chose wins over the one their words suggest.
    const shownCategory = category !== 'All' ? category : needCategory
    const matching = (columns: string) => {
      let req = supabase.from('businesses').select(columns, { count: 'exact' }).eq('status', 'approved').eq('verified', true)
      for (const filter of either) req = req.or(filter)
      if (shownCategory) req = req.eq('category', shownCategory)
      for (const ids of within) req = req.in('id', ids)
      return req
    }

    if (query || !['name', 'newest', 'rating'].includes(sortBy)) {
      const rows: OrderRow[] = []
      for (;;) {
        // The database returns at most 1,000 rows a request, so read until the count is reached.
        const { data, count, error } = await matching(text || needTerms.length ? `${ORDER_COLUMNS},description,address` : ORDER_COLUMNS)
          .order('id', { ascending: true }).range(rows.length, rows.length + 999)
        if (stale()) return null
        if (error) return failed
        rows.push(...((data ?? []) as unknown as OrderRow[]))
        if (!data?.length || rows.length >= (count ?? 0)) break
      }
      const matched = needTerms.length ? rows.filter(row => matchesNeed(row, needTerms, checkedForNeed)) : text ? withoutStrayLetters(rows, text, checkedForText) : rows
      // "plumber" is a whole need too: every checked plumber fits it equally, so the city decides who comes first.
      const named = SERVICE_CHOICES.find(item => item.tag === serviceSearchTag(text))
      const fit = needTerms.length ? { terms: needTerms, checked: checkedForNeed, lead: need?.lead }
        : named ? { terms: serviceTerms(named.key), checked: checkedForText } : undefined
      return pageOf(localOrder(matched, shownCity, text, new Date(), fit).map(row => row.id))
    }

    let req = matching(LISTING_COLUMNS)
    if (sortBy === 'name') req = req.order('name', { ascending: true })
    else if (sortBy === 'newest') req = req.order('verified_at', { ascending: false, nullsFirst: false }).order('created_at', { ascending: false, nullsFirst: false })
    else req = req.order('rating', { ascending: false, nullsFirst: false }).order('name', { ascending: true })
    // Deterministic tie-breaker prevents tied rows crossing page boundaries.
    const { data, count, error } = await req.order('id', { ascending: true }).range(from, from + PAGE_SIZE - 1)
    if (stale()) return null
    if (error) return failed
    return { data: (data ?? []) as unknown as Business[], count: count ?? 0, next: from + (data?.length ?? 0), error: false }
  }

  type Found = { page: ListingPage; reading: LocalRequest | null; elsewhere: boolean }
  const hasListings = (page: ListingPage) => page.error || page.count > 0

  // Returns null when a newer search has replaced this one.
  async function runSearch(text: string, from: number, requestId: number, spoken?: SpokenRequest): Promise<Found | null> {
    const load = (where: string, need: LocalRequest | null) => need?.terms ? loadListings(from, requestId, where, '', undefined, need.category, need, spoken)
      : need ? loadListings(from, requestId, where, '', need.tag, need.category, undefined, spoken)
        : loadListings(from, requestId, where, text, undefined, undefined, undefined, spoken)
    let reading: LocalRequest | null = null
    let elsewhere = false
    let page: ListingPage | null
    // "plumber tracy" names a service and a city outright.
    const exact = serviceAndCity(text)
    const whole = wholeNeed(text)
    const where = exact?.city ?? whole?.city ?? city
    if (whole?.terms) {
      // "vet" or "eye doctor": go by the meaning, because the letters alone match the wrong names.
      page = await load(where, whole)
      if (!page) return null
      if (hasListings(page)) reading = whole
      else if (whole.instead && where !== 'All Cities') {
        // No barber in this city: its haircut places come before a barber in the next one.
        const other = wholeNeed(whole.instead)
        const local = await load(where, other)
        if (!local) return null
        if (other && !local.error && local.count > 0) { page = local; reading = { ...other, city: whole.city } }
      }
      if (!hasListings(page) && where !== 'All Cities') {
        // The right business in the next city beats a stray word match in this one.
        page = await load('All Cities', whole)
        if (!page) return null
        if (!page.error && page.count > 0) { reading = { ...whole, city: where }; elsewhere = true }
      }
      if (!hasListings(page)) page = await load(city, null)
    } else {
      const category = whole ? SERVICE_CHOICES.find(item => item.key === whole.service)?.category : undefined
      page = await loadListings(from, requestId, where, text, exact?.tag, category, undefined, spoken)
      if (exact) reading = exact
      // Few listings use the word itself ("roofer"), so checked ones for the same job follow them.
      if (page && !page.error && whole && !exact && page.count < FEW_RESULTS) {
        const more = await load(where, whole)
        if (!more) return null
        if (!more.error && more.count > 0) {
          page = await loadIds([...new Set([...(page.order ?? []), ...(more.order ?? [])])], 0, requestId)
          reading = whole
        }
      }
    }
    if (page && !hasListings(page)) {
      // Nothing has those words: read it the way a neighbor would mean it.
      const need = understandRequest(text)
      const matches = need ? await load(need.city ?? city, need) : page
      if (!matches) return null
      if (need && hasListings(matches)) { page = matches; reading = need }
      const asked = need?.city ?? where
      if (!hasListings(matches) && asked !== 'All Cities') {
        // Still nothing in this city, so show what the other three have and say so.
        for (const option of need ? [need, null] : [null]) {
          const wider = await load('All Cities', option)
          if (!wider) return null
          if (!wider.error && wider.count > 0) { page = wider; reading = option && { ...option, city: asked }; elsewhere = true; break }
        }
      }
    }
    return page && { page, reading, elsewhere }
  }

  // "se habla español" or "plumber who speaks Spanish". Null `found` means no listing says so.
  async function runSpoken(spoken: SpokenRequest, from: number, requestId: number): Promise<{ found: Found | null } | null> {
    const named = (reading: LocalRequest | null, label: string): LocalRequest => ({ ...(reading ?? { city: null }), label })
    if (!languageOnly(spoken)) {
      const result = await runSearch(spoken.rest, from, requestId, spoken)
      if (!result) return null
      const label = `${result.reading?.label ?? spoken.rest} (speaks ${spoken.language})`
      return { found: hasListings(result.page) ? { ...result, reading: named(result.reading, label) } : null }
    }
    const asked = splitCity(spoken.rest).city
    for (const where of [...new Set([asked ?? city, 'All Cities'])]) {
      const page = await loadListings(from, requestId, where, '', undefined, undefined, undefined, spoken)
      if (!page) return null
      if (hasListings(page)) return { found: { page, reading: { label: `businesses that say they speak ${spoken.language}`, city: asked }, elsewhere: where !== (asked ?? city) } }
    }
    return { found: null }
  }

  async function fetchPage(from: number, reset = false) {
    const requestId = ++fetchSequence.current
    if (reset) { setLoading(true); setLoadError(false); setLoadMoreError(false); setUnderstood(null); setNearby(false); setCorrected(null); setUnspoken(null) }
    else { setLoadingMore(true) }

    let reading = reset ? null : understood
    let elsewhere = reset ? false : nearby
    let spelling = reset ? null : corrected
    let notSpoken = reset ? null : unspoken
    let page: ListingPage | null
    if (!reset && orderRef.current) page = await loadIds(orderRef.current, from, requestId)
    else if (help && !help.withListings) page = { data: [], count: 0, next: 0, error: false }
    else if (!query) page = await loadListings(from, requestId, city, '')
    else {
      const spoken = spokenRequest(query)
      const speaking = spoken && await runSpoken(spoken, from, requestId)
      if (spoken && !speaking) return
      // No listing for the job says it speaks the language, so show the job and say so.
      const text = spoken && !languageOnly(spoken) ? spoken.rest : query
      let result = speaking?.found ?? await runSearch(text, from, requestId)
      if (!result) return
      if (spoken && !speaking?.found && hasListings(result.page)) notSpoken = spoken.language
      const better = hasListings(result.page) ? null : correctedSearch(text)
      if (better) {
        const retry = await runSearch(better, from, requestId)
        if (!retry) return
        if (!retry.page.error && retry.page.count > 0) { result = retry; spelling = better }
      }
      ({ page, reading, elsewhere } = result)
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
    const listings = page.data
    orderRef.current = page.order

    setUnderstood(reading)
    setNearby(elsewhere)
    setCorrected(spelling)
    setUnspoken(notSpoken)
    setBusinesses(prev => reset ? listings : [...prev, ...listings.filter(row => !prev.some(shown => shown.id === row.id))])
    setTotal(page.count)
    setOffset(page.next)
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
  const hasMore = offset < total

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
      <div className="mb-2 sm:mb-6">
        <div className="flex items-start justify-between gap-3">
        <h1 className="min-w-0 pt-1.5 sm:pt-0 text-[1.375rem] leading-8 tracking-tight sm:tracking-normal sm:text-3xl font-extrabold text-gray-900 break-words">{service ? `${service.label}${city === 'All Cities' ? ' across our four cities' : ` in ${city}`}` : 'Find your local help'}</h1>
        <FacebookShare url={directoryShareUrl(city, service?.key)} what={`${service ? service.label : 'local directory'} for ${city === 'All Cities' ? 'our four cities' : city}`} label="Share" tone="outline" className="shrink-0" />
        </div>
        <p className="hidden sm:block text-base text-gray-500 mt-1">Find services across our four cities. Confirm your exact job and service address directly.</p>
      </div>

      {loadError && <p role="alert" className="mb-5 bg-amber-50 border border-amber-300 p-4 rounded-xl">We couldn't load these listings. <button onClick={() => fetchPage(0, true)} className="inline-flex min-h-11 items-center font-bold underline">Try again</button></p>}
      {/* ── Search at every size; filters fold away below lg ── */}
      <div className="mb-2 lg:mb-5">
        <form onSubmit={handleSearch} className="relative max-w-3xl mb-3 lg:mb-4">
          <input
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            value={searchInput}
            onChange={(e) => handleSearchInput(e.target.value)}
            aria-label="Search businesses"
            placeholder="What do you need help with?"
            className={`[&::-webkit-search-cancel-button]:hidden w-full border border-slate-300 bg-white rounded-xl pl-4 ${searchInput ? 'pr-24' : 'pr-12'} min-h-12 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-blue-400`}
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

        {/* Below lg, Filters and All services share a row; whichever opens takes the full width */}
        <div className="grid grid-cols-2 items-start gap-2 lg:block">
        <details className="min-w-0 open:col-span-2 lg:hidden rounded-xl border border-slate-200 bg-white px-3">
          <summary className="min-h-11 cursor-pointer truncate py-3 text-sm font-semibold text-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]">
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
              <select id="mobile-directory-sort" value={SORT_OPTIONS.some(option=>option.value===sortBy) ? sortBy : 'local'} onChange={event=>router.push(sortUrl(event.target.value))} className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base text-slate-800 focus-visible:ring-2 focus-visible:ring-[#19352d]">
                {SORT_OPTIONS.map(option=><option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </div>}
          </div>
        </details>
        <DirectoryServices city={city} selected={service?.key} />
        </div>
      </div>

      {!query && sortBy === 'newest' && <p className="mb-4 text-sm text-slate-600">Newest uses recorded approval dates. Legacy listings without that date follow by record creation date. A website recheck does not change this order.</p>}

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
                        ? 'bg-[#1e3a5f] text-white'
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
                      ? 'bg-[#1e3a5f] text-white'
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
                      ? 'bg-[#1e3a5f] text-white'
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
          <div className="flex flex-row items-center justify-between gap-2 mb-1 sm:mb-4">
            <p role="status" aria-live="polite" className="min-w-0 text-sm text-gray-500">
              {loadError ? <span>Results unavailable</span> : loading ? (
                <span className="text-gray-400">Loading…</span>
              ) : help && total === 0 ? (
                <span>Here is what can help with <span className="font-semibold text-gray-900">&ldquo;{query}&rdquo;</span></span>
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
                href={`/suggest-business${city === 'All Cities' ? '' : `?${new URLSearchParams({city})}`}`}
                className="hidden sm:flex min-h-11 items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-xl border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-800 transition-all"
              >
                💡 Suggest a business
              </Link>
              <Link
                href="/submit-business"
                className="hidden sm:flex min-h-11 items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-xl border border-slate-300 bg-white text-[#1e3a5f] hover:border-[#1e3a5f] transition whitespace-nowrap"
              >
                <span aria-hidden="true">+</span> List your business
              </Link>
            </div>
          </div>

          {help && !loading && <SearchHelp help={help} />}
          {/* Relevance sort indicator */}
          {query && !loading && businesses.length > 0 && (
            <p className="text-sm text-slate-600 mb-3">
              {corrected && <>We found nothing for &ldquo;{query}&rdquo;, so these are results for <strong className="font-semibold text-slate-900">{corrected}</strong>. </>}
              {unspoken && <>None of these listings says it speaks {unspoken}, so ask when you call. </>}
              {nearby ? <>Nothing listed for this in {understood?.city ?? city} yet. <strong className="font-semibold text-slate-900">These are in or serve nearby cities</strong>, so ask if they can help at your address.</> : <>{understood && <>Showing <strong className="font-semibold text-slate-900">{understood.label}</strong>{(understood.city ?? city) === 'All Cities' ? ' across our four cities' : ` for ${understood.city ?? city}`}, based on what you typed. </>}
              Closest matches first, then businesses based in {(understood?.city ?? city) === 'All Cities' ? 'our four cities' : understood?.city ?? city}. Confirm your exact job and service address directly.</>}
            </p>
          )}
          {!query && !loading && sortBy === 'local' && businesses.length > 0 && <OrderNote city={city} />}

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
          ) : loadError || (help && businesses.length === 0) ? null : businesses.length === 0 ? (
            <DirectoryEmptyState filters={filters} />
          ) : (
            <>
              <div className="space-y-3">
                {businesses.map((biz) => (
                  <BusinessCard key={biz.id} biz={biz} highlightCategory={category !== 'All' && biz.category === category} city={understood?.city ?? city} service={service?.key} returnTo={directoryHref(filters)} note={!query && sortBy === 'newest' ? biz.verified_at ? `Recorded approval · ${checkDate(biz.verified_at)}` : `Record created · ${checkDate(biz.created_at)} (approval date unavailable)` : undefined} />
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
                    {loadingMore ? 'Loading…' : `Load More (${total - offset} remaining)`}
                  </button>
                </div>
              )}

              {query && !nearby && city !== 'All Cities' && !understood?.city && total < FEW_RESULTS && (
                <Link href={directoryHref(filters, {city:'All Cities'})} className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-center text-sm font-semibold text-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d] sm:w-auto">Look in all four cities →</Link>
              )}

              {!hasMore && !loadMoreError && <p className="mt-6 text-sm text-slate-600">Someone missing from this list? <Link href={`/suggest-business${city === 'All Cities' ? '' : `?${new URLSearchParams({city})}`}`} className="inline-flex min-h-11 items-center font-semibold text-[#19352d] underline underline-offset-4">Suggest a business</Link></p>}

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
      <p className="mt-6 text-sm text-slate-600 sm:hidden">Confirm your exact job and service address directly with each business.</p>
      <div className="mt-6"><ShortlistShare city={city} service={service?.key} /></div>
      <ResidentOutcome city={city} />
    </div>
  )
}
