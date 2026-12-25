import type { SupabaseClient } from '@supabase/supabase-js'
import { CITIES, RELAUNCH_CITY_NAMES, type CityConfig } from './cities'
import { SERVICE_CHOICES } from './services'

export type ServiceChoice = typeof SERVICE_CHOICES[number]

// Below this, a page adds little over the directory. It stays readable, but is
// kept out of search results and the sitemap until more providers are checked.
export const MIN_INDEXED_PROVIDERS = 3

// The words residents use for the provider, not the job. Used in headings and titles.
const PROVIDERS: Record<ServiceChoice['key'], string> = {
  moving: 'Movers',
  'moving-labor': 'Moving Labor Help',
  'tv-mounting': 'TV Mounting Services',
  'furniture-assembly': 'Furniture Assembly Services',
  handyman: 'Handyman Services',
  'roof-repair': 'Roof Repair Companies',
  'ev-charger-installation': 'EV Charger Installers',
  'garage-door-repair': 'Garage Door Repair Companies',
  'heating-air-conditioning': 'Heating & Air Conditioning Companies',
  'electrical-services': 'Electricians',
  plumbing: 'Plumbers',
  'carpet-tile-cleaning': 'Carpet & Tile Cleaners',
  'trash-can-cleaning': 'Trash Can Cleaning Services',
  'gutter-cleaning': 'Gutter Cleaning Services',
  'pressure-washing': 'Pressure Washing Services',
  'window-cleaning': 'Window Cleaning Services',
  'dryer-vent-cleaning': 'Dryer Vent Cleaning Services',
  'junk-removal': 'Junk Removal Services',
  'pest-control': 'Pest Control Companies',
  'house-cleaning': 'House Cleaning Services',
  landscaping: 'Landscapers & Yard Care',
  'solar-bird-exclusion': 'Solar Bird Exclusion Services',
  'holiday-light-installation': 'Holiday Light Installers',
  'mobile-mechanic': 'Mobile Mechanics',
  'mobile-auto-detailing': 'Mobile Auto Detailers',
  'mobile-dog-grooming': 'Mobile Dog Groomers',
  'pet-sitting': 'Pet Sitters',
  'pet-boarding': 'Pet Boarding',
  'dog-training': 'Dog Trainers',
  'dog-walking': 'Dog Walkers',
  babysitting: 'Babysitters',
  'nanny-care': 'Nanny Care',
  daycare: 'Daycares',
}

export function serviceProviders(service: ServiceChoice): string {
  return PROVIDERS[service.key]
}

// "Handyman Services Serving Lathrop" repeats itself; people and companies serve, services are for a city.
export function serviceHeading(service: ServiceChoice, cityName: string, titleCase = false): string {
  const providers = serviceProviders(service)
  return `${providers} ${/(Services|Help|Care|Boarding)$/.test(providers) ? 'for' : titleCase ? 'Serving' : 'serving'} ${cityName}`
}

export function servicePagePath(cityName: string, serviceKey: string): string | null {
  const city = CITIES.find(item => item.name === cityName && RELAUNCH_CITY_NAMES.some(name => name === cityName))
  return city && SERVICE_CHOICES.some(item => item.key === serviceKey) ? `/${city.slug}/${serviceKey}` : null
}

export function servicePageFromSlugs(citySlug: string, serviceSlug: string): { city: CityConfig; service: ServiceChoice } | null {
  const city = CITIES.find(item => item.slug === citySlug && RELAUNCH_CITY_NAMES.some(name => name === item.name))
  const service = SERVICE_CHOICES.find(item => item.key === serviceSlug)
  return city && service ? { city, service } : null
}

// `count` is null when the listings could not be read; that must not remove a page from Google.
export function servicePageMetadata(city: CityConfig, service: ServiceChoice, count: number | null, names: string[] = []) {
  const many = count !== null && count >= MIN_INDEXED_PROVIDERS
  const title = `${serviceHeading(service, city.name, true)}, CA${many ? `: ${count} to Compare` : ''} | MoHoLocal`
  const description = many
    ? `Compare ${count} options serving ${city.name}, including ${names.slice(0, 2).join(' and ')}. See phone numbers, websites, areas served and the date we checked each one.`
    : `Find ${service.label.toLowerCase()} serving ${city.name}, CA. See phone numbers, websites, areas served and the date we checked each one.`
  const url = `https://www.moholocal.com${servicePagePath(city.name, service.key)}`
  return {
    title, description,
    alternates: { canonical: url },
    ...(count !== null && !many ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description, url, type: 'website' as const, siteName: 'MoHoLocal', locale: 'en_US' },
  }
}

export type CoverageRow = { business_id: string; service_areas: string[]; service_tags: string[]; businesses: { category: string } }

// Distinct approved providers per city and service, matching the directory's service filter.
export function countServiceProviders(rows: CoverageRow[]) {
  const found = new Map<string, Set<string>>()
  for (const row of rows) {
    for (const city of RELAUNCH_CITY_NAMES) {
      if (!row.service_areas?.includes(city)) continue
      for (const service of SERVICE_CHOICES) {
        if (row.businesses?.category !== service.category || !row.service_tags?.includes(service.tag)) continue
        const path = servicePagePath(city, service.key)!
        found.set(path, (found.get(path) ?? new Set()).add(row.business_id))
      }
    }
  }
  return new Map([...found].map(([path, ids]) => [path, ids.size]))
}

export async function loadServiceCounts(db: SupabaseClient, cities: readonly string[] = RELAUNCH_CITY_NAMES) {
  const rows: CoverageRow[] = []
  const pageSize = 500
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await db.from('listing_checks')
      .select('business_id,service_areas,service_tags,businesses!inner(category)')
      .eq('businesses.status', 'approved').eq('businesses.verified', true)
      .overlaps('service_areas', [...cities]).order('business_id').order('checked_at').range(from, from + pageSize - 1)
    if (error) throw error
    rows.push(...((data ?? []) as unknown as CoverageRow[]))
    if ((data ?? []).length < pageSize) break
  }
  return countServiceProviders(rows)
}
