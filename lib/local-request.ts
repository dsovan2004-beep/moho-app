import { RELAUNCH_CITY_NAMES } from './cities'
import { normalizeSearchApostrophes } from './directory-search'
import { servicePagePath } from './service-pages'
import { SERVICE_CHOICES, serviceSearchTag, serviceTerms } from './services'

// Neighbors ask in sentences ("anyone know an honest plumber in Tracy?"), not in
// directory keywords. This finds the one job and city a request names. It is used
// only when a literal search finds nothing, so it can never hide an exact match.

type ServiceKey = typeof SERVICE_CHOICES[number]['key']

// How residents describe a job that a checked service covers.
const SERVICE_PHRASES: Partial<Record<ServiceKey, readonly string[]>> = {
  plumbing: ['clogged drain', 'clogged toilet', 'clogged sink', 'drain cleaning', 'leaky faucet', 'faucet', 'toilet', 'leaking pipe',
    'burst pipe', 'water leak', 'water heater', 'garbage disposal'],
  'heating-air-conditioning': ['ac', 'air conditioner', 'furnace', 'heater', 'thermostat'],
  'electrical-services': ['ceiling fan', 'light switch', 'electrical outlet', 'electrical panel', 'breaker'],
  handyman: ['handy man', 'handyperson', 'small repair', 'odd jobs', 'screen door', 'fix a door', 'fix my door'],
  'house-cleaning': ['cleaning lady', 'cleaning ladies', 'housekeeper', 'housekeeping', 'house keeper', 'clean my house', 'deep clean',
    'deep cleaning', 'move out cleaning', 'move out clean'],
  landscaping: ['lawn', 'grass', 'mowing', 'yard work', 'yard cleanup', 'gardening', 'weeds'],
  'pest-control': ['exterminator', 'ants', 'roaches', 'cockroaches', 'rats', 'mice', 'termites', 'bed bugs', 'bugs'],
  'junk-removal': ['haul away', 'hauling', 'dump run', 'old mattress'],
  'garage-door-repair': ['garage door'],
  'carpet-tile-cleaning': ['carpet cleaner', 'clean my carpet', 'grout cleaning'],
  'roof-repair': ['roofer', 'roof leak', 'leaking roof', 'roof'],
  moving: ['help moving', 'moving truck'],
  'tv-mounting': ['mount a tv', 'mount my tv', 'tv mounted', 'hang a tv', 'hang my tv'],
  'furniture-assembly': ['assemble furniture', 'ikea'],
  'ev-charger-installation': ['ev charger', 'tesla charger'],
  'gutter-cleaning': ['gutter'],
  'pressure-washing': ['power wash', 'power washing', 'pressure washer'],
  'window-cleaning': ['window cleaner', 'window washing', 'window washer'],
  'solar-bird-exclusion': ['pigeons'],
  'holiday-light-installation': ['hang christmas lights', 'install christmas lights', 'put up christmas lights', 'christmas light installation'],
  'mobile-auto-detailing': ['detailer', 'car detailing', 'auto detailing'],
  'pet-sitting': ['dog sitter', 'cat sitter', 'watch my dog', 'watch my cat'],
  'pet-boarding': ['dog boarding', 'kennel'],
  babysitting: ['babysit', 'watch my kids'],
}

// Common asks without a checked service tag: [words residents use, search text, label, category].
// The category keeps pet groomers out of a search for haircuts.
const SEARCH_NEEDS: readonly (readonly [words: readonly string[], search: string, label: string, category?: string])[] = [
  [['haircut', 'hair cut'], 'haircut', 'Haircuts', 'Beauty & Spa'],
  [['barber', 'barbershop'], 'barber', 'Barbers', 'Beauty & Spa'],
  [['hair salon', 'hairdresser', 'hair stylist', 'hairstylist'], 'hair salon', 'Hair salons', 'Beauty & Spa'],
  [['nail salon', 'manicure', 'pedicure'], 'nail salon', 'Nail salons', 'Beauty & Spa'],
  [['dog groomer', 'dog grooming', 'pet groomer', 'pet grooming', 'groomer', 'dog nails', 'dog nail trim'], 'grooming', 'Pet grooming', 'Pet Services'],
  [['veterinarian', 'vet'], 'veterinar', 'Veterinary care'],
  [['dentist'], 'dentist', 'Dentists'],
  [['pediatrician'], 'pediatric', 'Pediatric care'],
  [['urgent care'], 'urgent care', 'Urgent care'],
  [['chiropractor'], 'chiropract', 'Chiropractors'],
  [['child care', 'childcare'], 'child care', 'Child care', 'Education'],
  [['massage'], 'massage', 'Massage'],
  [['birthday cake', 'custom cake', 'wedding cake', 'baker', 'bakery'], 'bakery', 'Bakeries'],
  [['cookies'], 'cookies', 'Cookies'],
  [['caterer', 'catering'], 'catering', 'Catering'],
  [['photographer', 'family photos'], 'photograph', 'Photography'],
  [['tutor', 'tutoring'], 'tutoring', 'Tutoring'],
  [['locksmith', 'locked out'], 'locksmith', 'Locksmiths'],
  [['tow truck', 'towing'], 'towing', 'Towing'],
  [['mechanic', 'car repair', 'auto repair', 'fix my car'], 'auto repair', 'Auto repair', 'Automotive'],
  [['oil change'], 'oil change', 'Oil changes'],
  [['car wash'], 'car wash', 'Car washes'],
  [['smog', 'smog check'], 'smog', 'Smog checks'],
  [['car stereo', 'car radio'], 'stereo', 'Car stereo'],
  [['fence', 'fencing'], 'fence', 'Fence work', 'Home Services'],
  [['painter', 'house painting', 'paint my house'], 'painting', 'Painting', 'Home Services'],
  [['flooring'], 'flooring', 'Flooring'],
  [['concrete'], 'concrete', 'Concrete'],
  [['appliance', 'refrigerator', 'fridge', 'dishwasher', 'washing machine', 'dryer repair'], 'appliance', 'Appliance repair', 'Home Services'],
  [['pool service', 'pool cleaning', 'pool cleaner'], 'pool service', 'Pool service', 'Home Services'],
  [['sprinkler'], 'sprinkler', 'Sprinklers'],
  [['drywall'], 'drywall', 'Drywall'],
  [['notary'], 'notary', 'Notaries'],
  [['bounce house'], 'bounce house', 'Bounce houses'],
]

export type LocalRequest = { label: string; city: string | null; service?: ServiceKey; tag?: string; search?: string; category?: string }

const clean = (value: string) => ` ${normalizeSearchApostrophes(value).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim()} `

const CITY_WORDS = [...RELAUNCH_CITY_NAMES.map(name => [name.toLowerCase(), name] as const),
  ['mtn house', 'Mountain House'] as const, ['river islands', 'Lathrop'] as const]

// "house cleaning" must not be read out of "Mountain House cleaning", so cities go first.
function splitCity(text: string) {
  let rest = clean(text)
  const found = new Set<string>()
  for (const [words, city] of CITY_WORDS) {
    if (!rest.includes(` ${words} `)) continue
    found.add(city)
    rest = rest.replaceAll(` ${words} `, ' | ')
  }
  return { rest, city: found.size === 1 ? [...found][0] : null }
}

// "moving" alone is usually "we are moving here", not a request for movers.
const TOO_VAGUE = new Set(['moving', 'electrical'])
const PHRASES: readonly (readonly [string, Omit<LocalRequest, 'city'>])[] = [
  ...SERVICE_CHOICES.flatMap(item => [...serviceTerms(item.key), ...(SERVICE_PHRASES[item.key] ?? [])]
    .map(term => clean(term).trim()).filter(term => !TOO_VAGUE.has(term))
    .map(term => [term, { label: item.label, service: item.key, tag: item.tag }] as const)),
  ...SEARCH_NEEDS.flatMap(([words, search, label, category]) => words.map(term => [term, { label, search, category }] as const)),
].sort((a, b) => b[0].length - a[0].length)

// Posts that are not a request for a business, or that need an emergency line rather than a listing.
const NOT_A_REQUEST = /\b(for sale|selling|(now|anyone|is) hiring|looking for (a job|work)|(lost|missing|found) (my |a |our )?(dog|cat|puppy|kitten|pet)|gas leak|smells? (of |like )?gas|smelling gas)\b/

export function understandRequest(text: string): LocalRequest | null {
  const { rest, city } = splitCity(text.slice(0, 600))
  if (NOT_A_REQUEST.test(rest)) return null
  for (const [term, need] of PHRASES) {
    if (rest.includes(` ${term} `) || rest.includes(` ${term}s `)) return { ...need, city }
  }
  return null
}

// "plumber tracy": nothing but a service and a city, so both are certain.
export function serviceAndCity(query: string): LocalRequest | null {
  const { rest, city } = splitCity(query)
  const words = rest.replaceAll('|', ' ').replace(/ (in|near) /g, ' ').replace(/\s+/g, ' ').trim()
  const service = city ? SERVICE_CHOICES.find(item => item.tag === serviceSearchTag(words)) : undefined
  return service ? { label: service.label, city, service: service.key, tag: service.tag } : null
}

export function requestHref(request: LocalRequest, fallbackCity: string): string {
  const city = request.city ?? fallbackCity
  const page = request.service && servicePagePath(city, request.service)
  return page || `/directory?${new URLSearchParams({ city, category: request.category ?? 'All', q: request.search ?? request.tag ?? '' })}`
}
