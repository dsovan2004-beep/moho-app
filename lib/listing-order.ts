import { latestCheck } from './business-discovery'
import { RELAUNCH_CITY_NAMES } from './cities'
import { businessPhoneHref, businessWebsiteHref } from './contact-links'
import { normalizeSearchApostrophes } from './directory-search'
import { listingHours } from './listing-hours'
import type { ListingCheck } from './listing-evidence'

export const ORDER_COLUMNS = 'id,name,category,city,phone,website,hours,listing_checks(checked_at)'
export type OrderRow = {
  id: string; name: string; category: string; city: string; phone?: string | null; website?: string | null
  hours?: string | null; description?: string | null; listing_checks?: unknown
}

const RECENT_DAYS = 180

/** Pacific calendar day, so similar listings change places once a day, not on every visit. */
export function orderDay(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(now)
}

function turn(id: string, day: string) {
  let hash = 2166136261
  for (const char of `${day}:${id}`) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619)
  // Final mix: without it, IDs that differ only at the end would stay close together.
  hash = Math.imul(hash ^ (hash >>> 16), 2246822507)
  return (hash ^ (hash >>> 13)) >>> 0
}

// A need such as "eye doctor" arrives as the words listings use. A name with one of them, or a dated
// check for that service, comes before a passing mention.
export type NeedMatch = { terms: readonly string[]; checked: ReadonlySet<string>; lead?: readonly string[] }

function searchTier(row: OrderRow, query: string, need?: NeedMatch) {
  const name = normalizeSearchApostrophes(row.name).toLowerCase()
  if (need?.lead?.some(word => name.includes(word))) return -1
  if (need) return need.checked.has(row.id) || need.terms.some(term => name.includes(term)) ? 0 : 1
  if (!query) return 0
  if (name.startsWith(query)) return 0
  if (name.includes(query)) return 1
  if (row.category.toLowerCase().includes(query)) return 2
  return normalizeSearchApostrophes(row.description ?? '').toLowerCase().includes(query) ? 3 : 4
}

/**
 * Search closeness first, then businesses based in the chosen city, then ones people can reach,
 * then fuller and recently checked details. Equal listings take turns by day.
 * Ratings, sponsorship and "featured" are deliberately not inputs.
 */
export function localOrder<T extends OrderRow>(rows: T[], city: string, query = '', now = new Date(), need?: NeedMatch): T[] {
  const text = normalizeSearchApostrophes(query).toLowerCase().replace(/\s+/g, ' ').trim()
  const day = orderDay(now)
  const home: readonly string[] = city === 'All Cities' ? RELAUNCH_CITY_NAMES : [city]
  const since = now.getTime() - RECENT_DAYS * 86400000
  return rows.map(row => {
    const phone = Boolean(businessPhoneHref(row.phone ?? undefined)), website = Boolean(businessWebsiteHref(row.website ?? undefined))
    const check = latestCheck(row.listing_checks as ListingCheck | ListingCheck[] | null | undefined)
    const recent = Boolean(check && Date.parse(check.checked_at) >= since)
    return { row, key: [
      searchTier(row, text, need), home.includes(row.city) ? 0 : 1, phone || website ? 0 : 1,
      -[phone, website, listingHours(row.hours).length > 0, recent].filter(Boolean).length, turn(row.id, day),
    ] }
  }).sort((a, b) => {
    const at = a.key.findIndex((value, index) => value !== b.key[index])
    return at < 0 ? a.row.id.localeCompare(b.row.id) : a.key[at] - b.key[at]
  }).map(item => item.row)
}

/** Said wherever this order is used, so nobody mistakes it for a ranking of quality. */
export function localOrderNote(city: string) {
  return `Businesses based in ${city === 'All Cities' ? 'our four cities' : city} come first, then those with the fullest, recently checked details. Similar listings take turns each day. This is not a rating, and payment never changes it.`
}
