import { RELAUNCH_CITY_NAMES } from './cities'
import { normalizeSearchApostrophes } from './directory-search'
import { SERVICE_PAGES, servicePagePath, serviceTags } from './service-pages'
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
  'junk-removal': ['junk pickup', 'junk hauler', 'trash hauling', 'haul away', 'hauling', 'dump run', 'old mattress'],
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

// Everyday needs outside the directory's service filter. `terms` are what listings write, `page` adds
// that service page's checked tags, and `category` keeps a vet search away from "Taqueria Yvette".
// `loose` words are read only when they are the whole search, not inside a sentence.
type Need = { words: readonly string[]; search: string; label: string; category?: string; terms?: readonly string[]; page?: string; loose?: readonly string[] }
const HEALTH = 'Health & Wellness', BEAUTY = 'Beauty & Spa'
const SEARCH_NEEDS: readonly Need[] = [
  { words: ['haircut', 'hair cut', 'kids haircut'], search: 'haircut', label: 'Haircuts', category: BEAUTY, terms: ['haircut', 'hair cut', 'barber', 'hair salon'], page: 'haircuts' },
  { words: ['barber', 'barbershop', 'barber shop'], search: 'barber', label: 'Barbers', category: BEAUTY, page: 'barbers' },
  { words: ['hair salon', 'hairdresser', 'hair stylist', 'hairstylist'], search: 'hair salon', label: 'Hair salons', category: BEAUTY, page: 'haircuts' },
  { words: ['nail salon', 'manicure', 'pedicure'], loose: ['nails'], search: 'nail salon', label: 'Nail salons', category: BEAUTY, terms: ['nail', 'manicure', 'pedicure'], page: 'nail-salons' },
  { words: ['day spa'], loose: ['spa', 'facial'], search: 'spa', label: 'Spas', category: BEAUTY, terms: ['spa', 'facial'] },
  { words: ['dog groomer', 'dog grooming', 'pet groomer', 'pet grooming', 'groomer', 'dog nails', 'dog nail trim'], search: 'grooming', label: 'Pet grooming', category: 'Pet Services', terms: ['groom'], page: 'dog-grooming' },
  { words: ['veterinarian', 'vet', 'animal hospital', 'vet clinic'], search: 'veterinar', label: 'Veterinary care', category: 'Pet Services', terms: ['veterinar', 'vet clinic', 'animal hospital'], page: 'veterinarians' },
  { words: ['pet store', 'pet food', 'dog food', 'pet supplies'], search: 'pet supplies', label: 'Pet supplies', terms: ['pet supplies', 'pet store', 'pet food', 'petsmart', 'petco'] },
  { words: ['dentist', 'kids dentist', 'orthodontist'], loose: ['dental'], search: 'dentist', label: 'Dentists', category: HEALTH, terms: ['dentist', 'dental', 'orthodont'], page: 'dentists' },
  { words: ['pediatrician'], search: 'pediatric', label: 'Pediatric care', category: HEALTH },
  { words: ['family doctor', 'primary care', 'primary care doctor'], loose: ['doctor', 'physician', 'medical clinic'], search: 'primary care', label: 'Doctors & clinics', category: HEALTH, terms: ['doctor', 'physician', 'primary care', 'pediatric', 'urgent care', 'medical center', 'medical office', 'medical group', 'kaiser'] },
  { words: ['urgent care'], search: 'urgent care', label: 'Urgent care', category: HEALTH },
  { words: ['emergency room'], loose: ['hospital'], search: 'hospital', label: 'Hospitals & urgent care', category: HEALTH, terms: ['hospital', 'urgent care', 'emergency'] },
  { words: ['eye doctor', 'eye exam', 'optometrist'], loose: ['glasses', 'eyeglasses', 'eye care', 'contact lenses'], search: 'optometr', label: 'Eye doctors', category: HEALTH, terms: ['optometr', 'optical', 'eye exam'], page: 'eye-doctors' },
  { words: ['chiropractor'], search: 'chiropract', label: 'Chiropractors', category: HEALTH },
  { words: ['physical therapist', 'physical therapy'], search: 'physical therap', label: 'Physical therapy', category: HEALTH, terms: ['physical therap', 'rehabilitation'] },
  { words: ['senior care', 'caregiver', 'elder care', 'home care'], search: 'senior care', label: 'Senior & home care', category: HEALTH, page: 'senior-care', terms: ['senior', 'home care', 'caregiver'] },
  { words: ['fitness center'], loose: ['gym', 'fitness', 'workout'], search: 'fitness', label: 'Gyms & fitness', category: HEALTH, terms: ['gym', 'fitness', 'crossfit', 'workout'], page: 'gyms' },
  { words: ['child care', 'childcare'], search: 'child care', label: 'Child care', category: 'Education', terms: ['child care', 'childcare', 'daycare', 'day care'] },
  { words: ['preschool'], search: 'preschool', label: 'Preschools', category: 'Education', page: 'preschools' },
  { words: ['massage'], search: 'massage', label: 'Massage', page: 'massage' },
  { words: ['birthday cake', 'custom cake', 'wedding cake', 'baker', 'bakery'], loose: ['cake', 'cakes'], search: 'bakery', label: 'Bakeries', terms: ['bakery', 'bakeries', 'home baker', 'cake'], page: 'bakeries' },
  { words: ['cookies'], search: 'cookies', label: 'Cookies', terms: ['cookie'] },
  { words: ['donut', 'doughnut'], search: 'donut', label: 'Donuts', terms: ['donut', 'doughnut'] },
  { words: ['boba', 'bubble tea', 'milk tea'], search: 'boba', label: 'Boba & milk tea', terms: ['boba', 'bubble tea', 'milk tea'] },
  { words: ['caterer', 'catering'], search: 'catering', label: 'Catering', terms: ['catering', 'caterer'], page: 'catering' },
  { words: ['photographer', 'family photos'], search: 'photograph', label: 'Photography', page: 'photographers' },
  { words: ['tutor', 'tutoring', 'math tutor', 'reading tutor'], search: 'tutoring', label: 'Tutoring', category: 'Education', terms: ['tutor'], page: 'tutors' },
  { words: ['dance class', 'dance lesson', 'ballet'], search: 'dance', label: 'Dance classes', category: 'Education', page: 'dance-classes' },
  { words: ['karate', 'martial arts', 'taekwondo', 'jiu jitsu', 'self defense class'], search: 'martial arts', label: 'Martial arts', category: 'Education', terms: ['martial', 'karate', 'jiu-jitsu', 'tae kwon do', 'taekwondo'], page: 'martial-arts' },
  { words: ['swim lesson', 'swimming lesson', 'swim class', 'swim school'], search: 'swim', label: 'Swim lessons', category: 'Education', terms: ['swim'] },
  { words: ['skating class', 'skate park', 'skating lesson'], loose: ['skating'], search: 'skate', label: 'Skating', terms: ['skate', 'skating'] },
  { words: ['kids activities', 'things to do with kids', 'activities for kids'], search: 'gymnastics', label: 'Kids activities', terms: ['gymnastics', 'swim school', 'dance', 'martial arts', 'jiu-jitsu', 'tae kwon do', 'bowling', 'skate park'] },
  { words: ['locksmith', 'locked out'], search: 'locksmith', label: 'Locksmiths', page: 'locksmiths' },
  { words: ['tow truck', 'towing', 'roadside assistance'], search: 'towing', label: 'Towing', category: 'Automotive', page: 'towing' },
  { words: ['mechanic', 'car repair', 'auto repair', 'fix my car', 'brake repair'], loose: ['brakes', 'auto shop', 'car mechanic', 'auto mechanic'], search: 'auto repair', label: 'Car repair', category: 'Automotive', terms: ['auto repair', 'car repair', 'mechanic', 'brakes'], page: 'auto-repair' },
  { words: ['oil change'], search: 'oil change', label: 'Oil changes', category: 'Automotive', page: 'oil-change' },
  { words: ['car wash'], search: 'car wash', label: 'Car washes', category: 'Automotive', page: 'car-washes' },
  { words: ['smog', 'smog check', 'smog test'], search: 'smog', label: 'Smog checks', category: 'Automotive', page: 'smog-check' },
  { words: ['flat tire', 'tire shop', 'new tires'], loose: ['tire', 'tires'], search: 'tire', label: 'Tires', category: 'Automotive', page: 'tires' },
  { words: ['car stereo', 'car radio'], search: 'stereo', label: 'Car stereo', terms: ['stereo', 'car audio'] },
  { words: ['airport ride', 'airport shuttle', 'ride to the airport'], search: 'airport shuttle', label: 'Airport rides', terms: ['airport shuttle', 'airporter'], page: 'airport-shuttles' },
  { words: ['fence', 'fencing'], search: 'fence', label: 'Fence work', category: 'Home Services', terms: ['fence', 'fencing'], page: 'fencing' },
  { words: ['painter', 'house painting', 'paint my house'], search: 'painting', label: 'Painting', category: 'Home Services', page: 'painting' },
  { words: ['tree trimming', 'tree removal', 'tree service', 'tree trimmer', 'cut down a tree'], search: 'tree service', label: 'Tree service', category: 'Home Services', terms: ['tree service', 'tree trimming', 'tree removal', 'tree care'], page: 'tree-service' },
  { words: ['general contractor', 'kitchen remodel', 'bathroom remodel', 'remodeling'], loose: ['contractor', 'remodel'], search: 'remodel', label: 'Remodeling', category: 'Home Services', terms: ['remodel', 'general contractor', 'renovation'], page: 'remodeling' },
  { words: ['flooring'], search: 'flooring', label: 'Flooring' },
  { words: ['concrete'], search: 'concrete', label: 'Concrete', page: 'concrete' },
  { words: ['appliance', 'appliance repair', 'refrigerator', 'fridge', 'dishwasher', 'washing machine', 'dryer repair', 'washer repair'], search: 'appliance', label: 'Appliance repair', category: 'Home Services', page: 'appliance-repair' },
  { words: ['pool service', 'pool cleaning', 'pool cleaner'], search: 'pool service', label: 'Pool service', category: 'Home Services', terms: ['pool service', 'pool cleaning', 'pool maintenance'], page: 'pool-service' },
  { words: ['sprinkler', 'sprinkler repair', 'irrigation'], search: 'sprinkler', label: 'Sprinklers', terms: ['sprinkler', 'irrigation'], page: 'sprinkler-repair' },
  { words: ['drywall'], search: 'drywall', label: 'Drywall' },
  { words: ['notary'], search: 'notary', label: 'Notaries' },
  { words: ['tax preparer', 'tax preparation', 'accountant', 'bookkeeper', 'tax help'], loose: ['tax', 'taxes', 'cpa'], search: 'tax', label: 'Tax & accounting', category: 'Retail', terms: ['tax', 'accounting', 'bookkeep'], page: 'tax-accounting' },
  { words: ['real estate agent', 'realtor'], search: 'realt', label: 'Real estate agents', category: 'Real Estate', terms: ['realtor', 'realty', 'real estate'], page: 'real-estate-agents' },
  { words: ['car insurance', 'home insurance', 'insurance agent', 'auto insurance'], search: 'insurance', label: 'Insurance', page: 'insurance' },
  { words: ['laundromat'], loose: ['laundry'], search: 'laundry', label: 'Laundromats', terms: ['laundry', 'laundromat'] },
  { words: ['florist', 'flower shop'], loose: ['flowers'], search: 'floral', label: 'Florists', category: 'Retail', terms: ['florist', 'floral', 'flower'], page: 'florists' },
  { words: ['lawyer', 'attorney', 'law firm'], search: 'lawyer', label: 'Lawyers', category: 'Retail', terms: ['lawyer', 'attorney', 'law office'], page: 'lawyers' },
  { words: ['driving school', 'driving lesson', 'drivers ed', 'driver education'], search: 'driving school', label: 'Driving schools', category: 'Education', terms: ['driving school', 'driving lesson', 'driver training'], page: 'driving-schools' },
  { words: ['counselor', 'counseling', 'marriage counselor', 'family therapist', 'child therapist'], loose: ['therapist', 'therapy'], search: 'counseling', label: 'Therapists & counseling', category: HEALTH, terms: ['counseling', 'therapist'], page: 'therapists' },
  { words: ['dermatologist', 'skin doctor'], search: 'dermatolog', label: 'Skin doctors', category: HEALTH, page: 'dermatologists' },
  { words: ['phone repair', 'computer repair', 'laptop repair', 'iphone repair', 'cell phone repair'], search: 'phone repair', label: 'Phone & computer repair', terms: ['phone repair', 'computer repair', 'electronics repair', 'repairall'] },
  { words: ['bike shop', 'bike repair', 'bicycle repair'], loose: ['bike', 'bicycle'], search: 'bicycle', label: 'Bikes', category: 'Retail', terms: ['bicycle', 'bike'] },
  { words: ['bounce house'], search: 'bounce house', label: 'Bounce houses', terms: ['bounce house', 'jumper'] },
  { words: ['table rental', 'chair rental', 'party rental', 'tables and chairs', 'tent rental'], search: 'party rental', label: 'Party rentals', terms: ['party rental', 'table and chair', 'tables and chairs'], page: 'party-rentals' },
  { words: ['party venue', 'event venue', 'banquet hall', 'party place'], search: 'banquet', label: 'Party & event spaces', terms: ['banquet', 'event space', 'private event', 'private parties'] },
  { words: ['fast food'], search: 'burger', label: 'Fast food', category: 'Restaurants', terms: ['fast food', 'burger', 'drive-thru'] },
]

export type LocalRequest = { label: string; city: string | null; service?: ServiceKey; tag?: string; search?: string; category?: string
  terms?: readonly string[]; tags?: readonly string[]; words?: string }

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
type Phrase = readonly [string, Omit<LocalRequest, 'city'>]
const needOf = ({ words, search, label, category, terms, page }: Need): Omit<LocalRequest, 'city'> => {
  const service = SERVICE_PAGES.find(item => item.key === page)
  return { label, search, category, words: words[0], terms: terms ?? [search], tags: service ? serviceTags(service) : [] }
}
const PHRASES: readonly Phrase[] = [
  ...SERVICE_CHOICES.flatMap(item => [...serviceTerms(item.key), ...(SERVICE_PHRASES[item.key] ?? [])]
    .map(term => clean(term).trim()).filter(term => !TOO_VAGUE.has(term))
    .map(term => [term, { label: item.label, service: item.key, tag: item.tag }] as const)),
  ...SEARCH_NEEDS.flatMap(need => need.words.map(term => [term, needOf(need)] as const)),
].sort((a, b) => b[0].length - a[0].length)
const WHOLE = new Map<string, Omit<LocalRequest, 'city'>>([...SEARCH_NEEDS.flatMap(need => (need.loose ?? []).map(term => [term, needOf(need)] as const)), ...PHRASES])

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

// Words around a need that do not change it: "best dentist near me", "cheap movers".
const EXTRA = new Set(('a an the any anyone anybody know knows of for in on at near nearby me my i we need needs want looking find best good great cheap affordable '
  + 'honest reliable trusted local emergency recommend recommendation recommendations someone who please open now today company companies service services shop shops place places').split(' '))

// A search that is only one need, give or take filler and a city. Precise enough to use before the
// literal words, which would answer "doctor" with "The Lock Doctors".
export function wholeNeed(query: string): LocalRequest | null {
  const { rest, city } = splitCity(query)
  const all = rest.replaceAll('|', ' ').replace(/\s+/g, ' ').trim()
  for (const text of [all, all.split(' ').filter(word => !EXTRA.has(word)).join(' ')]) {
    const need = WHOLE.get(text) ?? WHOLE.get(text.replace(/s$/, ''))
    if (need) return { ...need, city }
  }
  return null
}

export function requestHref(request: LocalRequest, fallbackCity: string): string {
  const city = request.city ?? fallbackCity
  const page = request.service && servicePagePath(city, request.service)
  return page || `/directory?${new URLSearchParams({ city, category: 'All', q: request.words ?? request.tag ?? '' })}`
}
