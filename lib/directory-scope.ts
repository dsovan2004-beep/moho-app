import { RELAUNCH_CITY_NAMES } from './cities'
import { UUID } from './directory-requests'
import type { SupabaseClient } from '@supabase/supabase-js'

// Listings based in the selected cities already match by city. Fetch only covered
// listings based elsewhere: every ID joins one request URL, which Supabase rejected
// between 500 and 650 IDs when measured on December 23, 2026.
export function outsideCoverage(db: SupabaseClient, cities: readonly string[]) {
  return db.from('listing_checks').select('business_id,businesses!inner(city)')
    .overlaps('service_areas',[...cities])
    .not('businesses.city','in',`(${cities.map(city=>`"${city}"`).join(',')})`)
}

// An outside-city office belongs in the regional view only with recorded coverage.
export function regionalDirectoryFilter(checkedIds: unknown[]) {
  const ids=[...new Set(checkedIds.filter((id):id is string=>typeof id==='string' && UUID.test(id)))]
  const cities=RELAUNCH_CITY_NAMES.map(city=>`"${city}"`).join(',')
  return `city.in.(${cities})${ids.length ? `,id.in.(${ids.join(',')})` : ''}`
}
