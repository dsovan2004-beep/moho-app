import { shareImage } from './share-image'
import type { SupabaseClient } from '@supabase/supabase-js'
import { CITIES, RELAUNCH_CITY_NAMES, type CityConfig } from './cities'
import { SERVICE_CHOICES } from './services'

// Everyday needs with their own page. They stay out of the directory's service filter, because
// that filter hides listings without a dated check, such as older dentists. `also` holds
// other checked tags that mean the same need.
const MORE_SERVICES = [
  { key: 'painting', label: 'Painting', category: 'Home Services', tag: 'painting' },
  { key: 'fencing', label: 'Fences', category: 'Home Services', tag: 'fencing', also: ['fence installation', 'fence repair'] },
  { key: 'locksmiths', label: 'Locksmiths', category: 'Home Services', tag: 'locksmith' },
  { key: 'tree-service', label: 'Tree service', category: 'Home Services', tag: 'tree service' },
  { key: 'appliance-repair', label: 'Appliance repair', category: 'Home Services', tag: 'appliance repair' },
  { key: 'pool-service', label: 'Pool service', category: 'Home Services', tag: 'pool service', also: ['pool cleaning'] },
  { key: 'solar-panel-cleaning', label: 'Solar panel cleaning', category: 'Home Services', tag: 'solar panel cleaning' },
  { key: 'remodeling', label: 'Remodeling', category: 'Home Services', tag: 'remodeling', also: ['kitchen remodeling', 'bathroom remodeling', 'general contractor'] },
  { key: 'auto-repair', label: 'Auto repair', category: 'Automotive', tag: 'auto repair' },
  { key: 'oil-change', label: 'Oil changes', category: 'Automotive', tag: 'oil change' },
  { key: 'tires', label: 'Tires', category: 'Automotive', tag: 'tires' },
  { key: 'collision-repair', label: 'Collision repair', category: 'Automotive', tag: 'collision repair', also: ['auto body'] },
  { key: 'smog-check', label: 'Smog checks', category: 'Automotive', tag: 'smog check' },
  { key: 'towing', label: 'Towing', category: 'Automotive', tag: 'towing' },
  { key: 'airport-shuttles', label: 'Airport rides', category: 'Automotive', tag: 'airport shuttle' },
  { key: 'dog-grooming', label: 'Dog grooming', category: 'Pet Services', tag: 'dog grooming' },
  { key: 'veterinarians', label: 'Veterinarians', category: 'Pet Services', tag: 'veterinarian', also: ['veterinary care'] },
  { key: 'haircuts', label: 'Haircuts & hair salons', category: 'Beauty & Spa', tag: 'haircuts', also: ['hair salon', 'barber'] },
  { key: 'barbers', label: 'Barbers', category: 'Beauty & Spa', tag: 'barber' },
  { key: 'nail-salons', label: 'Nail salons', category: 'Beauty & Spa', tag: 'nail salon', also: ['nails'] },
  { key: 'facials-waxing', label: 'Facials & waxing', category: 'Beauty & Spa', tag: 'facials', also: ['waxing'] },
  { key: 'dentists', label: 'Dentists', category: 'Health & Wellness', tag: 'dentist', also: ['pediatric dentist', 'kids dentist'] },
  { key: 'eye-doctors', label: 'Eye doctors', category: 'Health & Wellness', tag: 'eye doctor', also: ['optometrist', 'ophthalmologist', 'eye exams', 'eye exam'] },
  { key: 'dermatologists', label: 'Skin doctors', category: 'Health & Wellness', tag: 'dermatologist', also: ['skin doctor'] },
  { key: 'therapists', label: 'Therapists & counseling', category: 'Health & Wellness', tag: 'therapist', also: ['counseling'] },
  { key: 'gyms', label: 'Gyms & fitness', category: 'Health & Wellness', tag: 'gym', also: ['fitness'] },
  { key: 'senior-care', label: 'Senior & home care', category: 'Health & Wellness', tag: 'senior care', also: ['home care'] },
  { key: 'preschools', label: 'Preschools', category: 'Education', tag: 'preschool' },
  { key: 'tutors', label: 'Tutoring', category: 'Education', tag: 'tutoring', also: ['math tutoring'] },
  { key: 'dance-classes', label: 'Dance classes', category: 'Education', tag: 'dance classes' },
  { key: 'driving-schools', label: 'Driving schools', category: 'Education', tag: 'driving school', also: ['driving lessons'] },
  { key: 'catering', label: 'Catering', category: 'Restaurants', tag: 'catering' },
  { key: 'bakeries', label: 'Bakeries', category: 'Restaurants', tag: 'bakery', also: ['home baker', 'custom cakes', 'custom cookies'] },
  { key: 'party-rentals', label: 'Party rentals', category: 'Retail', tag: 'party rentals', also: ['bounce house rental', 'table and chair rental'] },
  { key: 'lawyers', label: 'Lawyers', category: 'Retail', tag: 'lawyer', also: ['attorney'] },
  { key: 'insurance', label: 'Insurance agents', category: 'Retail', tag: 'insurance', also: ['auto insurance', 'home insurance'] },
  { key: 'tax-accounting', label: 'Taxes & accounting', category: 'Retail', tag: 'tax preparation', also: ['accountant', 'accounting', 'bookkeeping', 'CPA'] },
  { key: 'florists', label: 'Florists', category: 'Retail', tag: 'florist' },
  { key: 'massage', label: 'Massage', category: 'Health & Wellness', alsoIn: 'Beauty & Spa', tag: 'massage' },
  { key: 'orthodontists', label: 'Braces & orthodontists', category: 'Health & Wellness', tag: 'orthodontist' },
  { key: 'pharmacies', label: 'Pharmacies', category: 'Retail', alsoIn: 'Health & Wellness', tag: 'pharmacy' },
  { key: 'med-spas', label: 'Med spas', category: 'Beauty & Spa', tag: 'med spa' },
  { key: 'real-estate-agents', label: 'Real estate agents', category: 'Real Estate', tag: 'real estate agent', also: ['realtor', 'real estate', 'real estate brokerage'] },
  { key: 'car-dealers', label: 'Car dealers', category: 'Automotive', tag: 'car dealer' },
  { key: 'car-washes', label: 'Car washes', category: 'Automotive', tag: 'car wash' },
  { key: 'window-tinting', label: 'Window tinting', category: 'Automotive', tag: 'window tinting' },
  { key: 'concrete', label: 'Concrete work', category: 'Home Services', tag: 'concrete' },
  { key: 'sprinkler-repair', label: 'Sprinklers & irrigation', category: 'Home Services', tag: 'sprinkler repair', also: ['irrigation'] },
  { key: 'self-storage', label: 'Self storage', category: 'Home Services', tag: 'self storage' },
  { key: 'shipping-printing', label: 'Shipping & printing', category: 'Retail', tag: 'shipping', also: ['printing'] },
  { key: 'clothing-stores', label: 'Clothing stores', category: 'Retail', tag: 'clothing' },
  { key: 'furniture-stores', label: 'Furniture stores', category: 'Retail', tag: 'furniture' },
  { key: 'photographers', label: 'Photographers', category: 'Retail', tag: 'photography' },
  { key: 'music-lessons', label: 'Music lessons', category: 'Education', alsoIn: 'Retail', tag: 'music lessons' },
  { key: 'martial-arts', label: 'Martial arts', category: 'Education', tag: 'martial arts' },
] as const

type ServiceKey = typeof SERVICE_CHOICES[number]['key'] | typeof MORE_SERVICES[number]['key']
export type ServiceChoice = { key: ServiceKey; label: string; category: string; tag: string; also?: readonly string[]; alsoIn?: string }
export const SERVICE_PAGES: readonly ServiceChoice[] = [...SERVICE_CHOICES, ...MORE_SERVICES]

export const serviceTags = (service: ServiceChoice): string[] => [service.tag, ...(service.also ?? [])]
// Some needs are filed under two categories, such as massage in a clinic or a spa.
export const serviceCategories = (service: ServiceChoice): string[] => [service.category, ...(service.alsoIn ? [service.alsoIn] : [])]
export const inServiceFilter = (service: ServiceChoice) => SERVICE_CHOICES.some(item => item.key === service.key)

// The same list in the directory: its checked filter, or a search that also finds older listings.
export function serviceDirectoryHref(service: ServiceChoice, cityName: string): string {
  return `/directory?${new URLSearchParams({ city: cityName, ...(service.alsoIn ? {} : { category: service.category }),
    ...(inServiceFilter(service) ? { service: service.key } : { q: service.tag }) })}`
}

// Below this, a page adds little over the directory. It stays readable, but is
// kept out of search results and the sitemap until more providers are checked.
export const MIN_INDEXED_PROVIDERS = 3

// The words residents use for the provider, not the job. Used in headings and titles.
const PROVIDERS: Record<ServiceKey, string> = {
  moving: 'Movers',
  'moving-labor': 'Moving Labor Help',
  'tv-mounting': 'TV Mounting Services',
  'furniture-assembly': 'Furniture Assembly Services',
  handyman: 'Handyman Services',
  'roof-repair': 'Roofers & Roof Repair',
  'ev-charger-installation': 'EV Charger Installers',
  'garage-door-repair': 'Garage Door Repair Companies',
  'heating-air-conditioning': 'AC & Heating Repair Companies',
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
  landscaping: 'Landscapers & Gardeners',
  'solar-bird-exclusion': 'Solar Panel Bird Proofing Services',
  'holiday-light-installation': 'Holiday Light Installers',
  'mobile-mechanic': 'Mobile Mechanics',
  'mobile-auto-detailing': 'Mobile Auto Detailers',
  'mobile-dog-grooming': 'Mobile Dog Groomers',
  'pet-sitting': 'Dog & Pet Sitters',
  'pet-boarding': 'Dog & Pet Boarding',
  'dog-training': 'Dog Trainers',
  'dog-walking': 'Dog Walkers',
  babysitting: 'Babysitters',
  'nanny-care': 'Nanny Care',
  daycare: 'Daycares & Child Care',
  painting: 'Painters',
  fencing: 'Fence Companies',
  locksmiths: 'Locksmiths',
  'tree-service': 'Tree Services',
  'appliance-repair': 'Appliance Repair Companies',
  'pool-service': 'Pool Services',
  'solar-panel-cleaning': 'Solar Panel Cleaning Services',
  'auto-repair': 'Mechanics & Auto Repair Shops',
  'oil-change': 'Oil Change Shops',
  'smog-check': 'Smog Check Stations',
  towing: 'Towing Companies',
  'airport-shuttles': 'Airport Shuttles & Rides',
  'dog-grooming': 'Dog Groomers',
  veterinarians: 'Vets & Animal Hospitals',
  haircuts: 'Haircuts & Hair Salons',
  barbers: 'Barbers',
  'nail-salons': 'Nail Salons',
  dentists: 'Dentists',
  'senior-care': 'Senior & Home Care',
  preschools: 'Preschools',
  tutors: 'Tutors',
  'dance-classes': 'Dance Classes',
  catering: 'Caterers',
  bakeries: 'Bakeries & Home Bakers',
  'party-rentals': 'Party Rentals',
  remodeling: 'Remodeling Contractors',
  tires: 'Tire Shops',
  'collision-repair': 'Collision Repair & Body Shops',
  'facials-waxing': 'Facials & Waxing',
  'eye-doctors': 'Eye Doctors',
  dermatologists: 'Dermatologists & Skin Doctors',
  therapists: 'Therapists & Counselors',
  gyms: 'Gyms & Fitness Studios',
  'driving-schools': 'Driving Schools',
  lawyers: 'Lawyers',
  insurance: 'Insurance Agents',
  'tax-accounting': 'Tax Preparers & Accountants',
  florists: 'Florists',
  massage: 'Massage Therapists',
  orthodontists: 'Braces & Orthodontists',
  pharmacies: 'Pharmacies',
  'med-spas': 'Med Spas',
  'real-estate-agents': 'Real Estate Agents',
  'car-dealers': 'Car Dealers',
  'car-washes': 'Car Washes',
  'window-tinting': 'Window Tinting Shops',
  concrete: 'Concrete Contractors',
  'sprinkler-repair': 'Sprinkler & Irrigation Companies',
  'self-storage': 'Storage Units & Self Storage',
  'shipping-printing': 'Shipping & Printing Stores',
  'clothing-stores': 'Clothing Stores',
  'furniture-stores': 'Furniture Stores',
  photographers: 'Photographers',
  'music-lessons': 'Music Lessons',
  'martial-arts': 'Martial Arts Classes',
}

// The jobs behind each service, in the words neighbors type. A page says "for things like", because
// not every provider listed does every one.
const JOBS: Partial<Record<ServiceKey, string>> = {
  plumbing: 'a clogged drain, a leaking toilet or no hot water',
  'electrical-services': 'a dead outlet, flickering lights or a new ceiling fan',
  'heating-air-conditioning': 'an AC that stopped cooling or a heater that won’t turn on',
  handyman: 'hanging shelves, fixing a door or patching a wall',
  'roof-repair': 'a roof leak or missing shingles',
  'garage-door-repair': 'a garage door that is stuck or won’t open',
  'appliance-repair': 'a fridge that isn’t cooling, a washer that won’t drain or a dryer with no heat',
  'junk-removal': 'an old couch, a mattress or a full garage',
  'pest-control': 'ants, spiders, roaches, rats or gophers',
  landscaping: 'mowing the lawn, pulling weeds or a yard cleanup',
  'tree-service': 'a fallen tree, trimming or stump removal',
  'house-cleaning': 'a regular cleaning, a deep clean or a move-out',
  'carpet-tile-cleaning': 'pet stains, dirty grout or a move-out',
  fencing: 'a fence that fell down or a new gate',
  'sprinkler-repair': 'a broken sprinkler head or a leaking line',
  painting: 'one room, the whole house or a faded fence',
  concrete: 'a new driveway, a patio or a cracked walkway',
  'solar-bird-exclusion': 'pigeons nesting under solar panels',
  'furniture-assembly': 'a bed frame, a crib or an IKEA box',
  moving: 'a local move, a move out of town or help packing',
  'moving-labor': 'loading a rental truck or carrying heavy furniture',
  locksmiths: 'keys locked in the car, a lost house key or a new lock',
  'auto-repair': 'a check engine light, bad brakes or a car that won’t start',
  'mobile-mechanic': 'a car that won’t start in your driveway',
  'collision-repair': 'a dent, a scraped bumper or damage after an accident',
  tires: 'a flat tire or a new set',
  towing: 'a breakdown, a dead battery or a car stuck in a parking spot',
  'pet-sitting': 'someone to feed, walk or stay with your pet while you are away',
  'dog-grooming': 'a bath, a haircut or a nail trim',
  veterinarians: 'a sick pet, shots, or spay and neuter',
  dentists: 'a toothache, a broken tooth or a cleaning',
  orthodontists: 'braces, clear aligners or a retainer',
  'eye-doctors': 'an eye exam, new glasses or contact lenses',
  babysitting: 'a date night, after-school hours or a weekend',
  daycare: 'full-time care, part-time care or toddlers',
  tutors: 'math, reading or homework help',
  'tax-accounting': 'your yearly tax return or bookkeeping',
  'self-storage': 'extra furniture, a move or an RV',
  'shipping-printing': 'mailing a package, printing documents or making copies',
  'facials-waxing': 'a facial, waxing or eyebrows',
}
export const serviceJobs = (service: ServiceChoice): string | null => JOBS[service.key] ?? null

export function serviceProviders(service: ServiceChoice): string {
  return PROVIDERS[service.key]
}

// "Handyman Services Serving Lathrop" repeats itself; people and companies serve, services are for a city.
export function serviceHeading(service: ServiceChoice, cityName: string, titleCase = false): string {
  const providers = serviceProviders(service)
  return `${providers} ${/(Services|Help|Care|Boarding|Classes|Rentals|Lessons|Storage|Roof Repair)$/.test(providers) ? 'for' : titleCase ? 'Serving' : 'serving'} ${cityName}`
}

export function servicePagePath(cityName: string, serviceKey: string): string | null {
  const city = CITIES.find(item => item.name === cityName && RELAUNCH_CITY_NAMES.some(name => name === cityName))
  return city && SERVICE_PAGES.some(item => item.key === serviceKey) ? `/${city.slug}/${serviceKey}` : null
}

export function servicePageFromSlugs(citySlug: string, serviceSlug: string): { city: CityConfig; service: ServiceChoice } | null {
  const city = CITIES.find(item => item.slug === citySlug && RELAUNCH_CITY_NAMES.some(name => name === item.name))
  const service = SERVICE_PAGES.find(item => item.key === serviceSlug)
  return city && service ? { city, service } : null
}

// `count` is null when the listings could not be read; that must not remove a page from Google.
export function servicePageMetadata(city: CityConfig, service: ServiceChoice, count: number | null, names: string[] = []) {
  const many = count !== null && count >= MIN_INDEXED_PROVIDERS
  const title = `${serviceHeading(service, city.name, true)}, CA${many ? `: ${count} to Compare` : ''} | MoHoLocal`
  const jobs = JOBS[service.key] ? ` for things like ${JOBS[service.key]}` : ''
  const description = many
    ? `Compare ${count} options serving ${city.name}${jobs}, including ${names.slice(0, 2).join(' and ')}. See phone numbers, websites, areas served and the date we checked each one.`
    : `Find ${service.label.toLowerCase()} serving ${city.name}, CA${jobs}. See phone numbers, websites, areas served and the date we checked each one.`
  const url = `https://www.moholocal.com${servicePagePath(city.name, service.key)}`
  return {
    title, description,
    alternates: { canonical: url },
    ...(count !== null && !many ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description, url, type: 'website' as const, siteName: 'MoHoLocal', locale: 'en_US', images: [shareImage(city.name)] },
  }
}

export type CoverageRow = { business_id: string; service_areas: string[]; service_tags: string[]; businesses: { category: string } }

// Distinct approved providers per city and service, matching what each page lists.
export function countServiceProviders(rows: CoverageRow[]) {
  const found = new Map<string, Set<string>>()
  for (const row of rows) {
    for (const city of RELAUNCH_CITY_NAMES) {
      if (!row.service_areas?.includes(city)) continue
      for (const service of SERVICE_PAGES) {
        if (!serviceCategories(service).includes(row.businesses?.category) || !serviceTags(service).some(tag => row.service_tags?.includes(tag))) continue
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
