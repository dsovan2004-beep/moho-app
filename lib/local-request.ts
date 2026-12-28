import { RELAUNCH_CITY_NAMES } from './cities'
import { normalizeSearchApostrophes } from './directory-search'
import { SPANISH, SPANISH_FILLER, SPANISH_LOOSE } from './spanish-words'
import { SERVICE_PAGES, servicePagePath, serviceTags } from './service-pages'
import { SERVICE_CHOICES, serviceSearchTag, serviceTerms } from './services'

// Neighbors ask in sentences ("anyone know an honest plumber in Tracy?"), not in
// directory keywords. This finds the one job and city a request names. It is used
// only when a literal search finds nothing, so it can never hide an exact match.

type ServiceKey = typeof SERVICE_CHOICES[number]['key']

// How residents describe a job that a checked service covers.
const SERVICE_PHRASES: Partial<Record<ServiceKey, readonly string[]>> = {
  plumbing: ['clogged drain', 'clogged toilet', 'clogged sink', 'drain cleaning', 'leaky faucet', 'faucet', 'toilet', 'leaking pipe',
    'burst pipe', 'water leak', 'water heater', 'garbage disposal', 'hot water', 'water pressure', 'clogged', 'kitchen sink', 'bathroom sink',
    'sink is', 'drain is', 'drain backed up', 'sewer line', 'sewer', 'leaking sink', 'leaky pipe'],
  'heating-air-conditioning': ['ac', 'air conditioner', 'furnace', 'heater', 'thermostat'],
  'electrical-services': ['ceiling fan', 'light switch', 'electrical outlet', 'electrical panel', 'breaker', 'outlet not working', 'outlets not working',
    'power outlet', 'wall outlet', 'flickering', 'light fixture', 'chandelier', 'wiring', 'rewire'],
  handyman: ['handy man', 'handyperson', 'small repair', 'odd jobs', 'screen door', 'fix a door', 'fix my door', 'hang pictures', 'hang shelves',
    'hang a picture', 'hang curtains', 'honey do list'],
  'house-cleaning': ['cleaning lady', 'cleaning ladies', 'housekeeper', 'housekeeping', 'house keeper', 'clean my house', 'deep clean',
    'deep cleaning', 'move out cleaning', 'move out clean'],
  landscaping: ['lawn', 'grass', 'mowing', 'yard work', 'yard cleanup', 'gardening', 'weeds'],
  'pest-control': ['exterminator', 'ants', 'roaches', 'cockroaches', 'rats', 'mice', 'termites', 'bed bugs', 'bugs',
    'spiders', 'wasps', 'wasp nest', 'bee removal', 'bees', 'gophers', 'gopher', 'moles', 'rodents', 'squirrels', 'mosquitoes', 'fleas', 'ticks'],
  'junk-removal': ['junk pickup', 'junk hauler', 'trash hauling', 'haul away', 'hauling', 'dump run', 'old mattress', 'mattress removal',
    'couch removal', 'old couch', 'old furniture', 'furniture removal', 'garage cleanout', 'cleanout', 'clean out my garage', 'clean out my house', 'clean out garage', 'appliance removal', 'hot tub removal'],
  'garage-door-repair': ['garage door'],
  'carpet-tile-cleaning': ['carpet cleaner', 'clean my carpet', 'grout cleaning', 'upholstery cleaning', 'couch cleaning', 'clean my couch', 'sofa cleaning'],
  'roof-repair': ['roofer', 'roof leak', 'leaking roof', 'roof'],
  moving: ['help moving', 'moving truck'],
  'tv-mounting': ['mount a tv', 'mount my tv', 'tv mounted', 'hang a tv', 'hang my tv'],
  'furniture-assembly': ['assemble furniture', 'assemble a bed', 'put together a bed', 'put together furniture', 'put together a crib', 'ikea'],
  'ev-charger-installation': ['ev charger', 'tesla charger'],
  'gutter-cleaning': ['gutter'],
  'pressure-washing': ['power wash', 'power washing', 'pressure washer'],
  'window-cleaning': ['window cleaner', 'window washing', 'window washer'],
  'solar-bird-exclusion': ['pigeons'],
  'holiday-light-installation': ['hang christmas lights', 'install christmas lights', 'put up christmas lights', 'christmas light installation'],
  'mobile-auto-detailing': ['detailer', 'car detailing', 'auto detailing'],
  'pet-sitting': ['dog sitter', 'cat sitter', 'watch my dog', 'watch my cat'],
  'pet-boarding': ['dog boarding', 'kennel'],
  babysitting: ['babysit', 'watch my kids', 'date night sitter'],
  daycare: ['infant care', 'toddler care'],
}

// Everyday needs outside the directory's service filter. `terms` are what listings write, `page` adds
// that service page's checked tags, and `category` keeps a vet search away from "Taqueria Yvette".
// `loose` words are read only when they are the whole search, not inside a sentence. `related` words
// are tried after the literal search: a listing that names tamales beats other Mexican food.
// `instead` is the next best search in the same city: a haircut place nearby beats a barber a city away.
// `lead` words in a name come first: a hospital before an urgent care when someone types "emergency room".
type Need = { words: readonly string[]; search: string; label: string; category?: string; terms?: readonly string[]; page?: string; loose?: readonly string[]; related?: readonly string[]; instead?: string; lead?: readonly string[] }
const FOOD = 'Restaurants', HEALTH = 'Health & Wellness', BEAUTY = 'Beauty & Spa'
const SEARCH_NEEDS: readonly Need[] = [
  { words: ['haircut', 'hair cut', 'kids haircut'], related: ['supercuts', 'super cuts', 'great clips', 'sport clips', 'sports clips', 'fantastic sams', 'cost cutters'], search: 'haircut', label: 'Haircuts', category: BEAUTY, terms: ['haircut', 'hair cut', 'barber', 'hair salon'], page: 'haircuts' },
  { words: ['barber', 'barbershop', 'barber shop'], search: 'barber', label: 'Barbers', category: BEAUTY, instead: 'haircut', page: 'barbers' },
  { words: ['hair salon', 'hairdresser', 'hair stylist', 'hairstylist', 'beauty salon'], loose: ['hair color', 'hair coloring', 'highlights', 'balayage', 'hair'], search: 'hair salon', label: 'Hair salons', category: BEAUTY, page: 'haircuts' },
  { words: ['nail salon', 'manicure', 'pedicure'], loose: ['nails'], search: 'nail salon', label: 'Nail salons', category: BEAUTY, terms: ['nail', 'manicure', 'pedicure'], page: 'nail-salons' },
  { words: ['day spa'], loose: ['spa', 'spas'], search: 'spa', label: 'Spas', category: BEAUTY, terms: ['spa', 'medspa', 'facial'] },
  { words: ['facial', 'esthetician', 'waxing', 'bikini wax', 'brazilian wax', 'leg wax'], search: 'facial', label: 'Facials & waxing', category: BEAUTY, terms: ['facial', 'waxing', 'esthetician'], page: 'facials-waxing' },
  { words: ['eyebrow threading', 'eyebrow waxing', 'eyebrows'], loose: ['threading', 'eyebrow', 'brows'], search: 'threading', label: 'Eyebrows & threading', category: BEAUTY, terms: ['threading', 'eyebrow', 'brows'] },
  { words: ['lash extension', 'eyelash extension', 'eyelashes'], loose: ['lash', 'lashes'], search: 'lash', label: 'Lashes', category: BEAUTY, terms: ['lash'] },
  { words: ['dog groomer', 'dog grooming', 'pet groomer', 'pet grooming', 'groomer', 'dog nails', 'dog nail trim', 'dog bath', 'dog haircut'], search: 'grooming', label: 'Pet grooming', category: 'Pet Services', terms: ['groom'], page: 'dog-grooming' },
  { words: ['veterinarian', 'vet', 'animal hospital', 'vet clinic', 'dog is sick', 'cat is sick', 'sick dog', 'sick cat', 'dog shots', 'cat shots', 'puppy shots', 'dog vaccine', 'pet vaccine', 'rabies shot',
    'spay', 'neuter'], search: 'veterinar', label: 'Veterinary care', category: 'Pet Services', terms: ['veterinar', 'vet clinic', 'animal hospital'], page: 'veterinarians' },
  { words: ['pet store', 'pet food', 'dog food', 'pet supplies'], search: 'pet supplies', label: 'Pet supplies', terms: ['pet supplies', 'pet store', 'pet food', 'petsmart', 'petco'] },
  { words: ['orthodontist', 'braces', 'invisalign', 'retainer'], search: 'orthodont', label: 'Braces & orthodontists', category: HEALTH, terms: ['orthodont', 'invisalign'], page: 'orthodontists' },
  { words: ['dentist', 'kids dentist', 'toothache', 'tooth ache', 'tooth hurts', 'broken tooth', 'chipped tooth', 'tooth pain', 'root canal', 'wisdom teeth', 'wisdom tooth', 'teeth cleaning', 'tooth extraction', 'dentures', 'dental implant',
    'teeth whitening', 'cavity'], loose: ['dental', 'tooth', 'teeth'], search: 'dentist', label: 'Dentists', category: HEALTH, terms: ['dentist', 'dental'], page: 'dentists' },
  { words: ['pediatrician'], search: 'pediatric', label: 'Pediatric care', category: HEALTH, terms: ['pediatrics', 'pediatrician', 'pediatric care', 'pediatric primary'] },
  { words: ['family doctor', 'primary care', 'primary care doctor'], loose: ['doctor', 'physician', 'medical clinic'], search: 'primary care', label: 'Doctors & clinics', category: HEALTH, terms: ['doctor', 'physician', 'primary care', 'pediatrics', 'urgent care', 'medical center', 'medical office', 'medical group', 'kaiser'] },
  { words: ['sports physical', 'school physical', 'physical exam'], search: 'physicals', label: 'Clinics to ask about physicals', category: HEALTH, terms: ['physicals', 'primary care', 'pediatrics', 'urgent care'] },
  { words: ['pharmacy', 'pharmacies', 'drugstore', 'drug store', 'prescription', 'flu shot', 'covid shot', 'covid vaccine'], search: 'pharmac', label: 'Pharmacies', terms: ['pharmacy', 'pharmacies'], page: 'pharmacies' },
  { words: ['blood test', 'blood work', 'lab test', 'drug test', 'dna test'], search: 'labs', label: 'Lab testing', category: HEALTH, terms: ['labs', 'laboratory', 'lab work', 'blood test', 'drug test'] },
  { words: ['credit union', 'open a bank account'], loose: ['bank', 'banks', 'banking', 'banco'], search: 'credit union', label: 'Banks & credit unions', terms: ['credit union', 'national bank', 'bank of'] },
  { words: ['foot doctor', 'podiatrist'], search: 'podiatr', label: 'Foot doctors', category: HEALTH, terms: ['podiatr', 'foot'] },
  { words: ['hearing aid', 'hearing test'], search: 'hearing', label: 'Hearing care', category: HEALTH },
  { words: [], loose: ['back pain', 'neck pain', 'sciatica', 'my back hurts', 'back hurts'], search: 'chiropract', label: 'Back & joint care', category: HEALTH, terms: ['chiropract', 'physical therap', 'spine'], page: 'chiropractors' },
  { words: ['urgent care'], search: 'urgent care', label: 'Urgent care', category: HEALTH },
  { words: ['emergency room'], loose: ['hospital'], search: 'hospital', label: 'Hospitals & urgent care', category: HEALTH, terms: ['hospital', 'urgent care', 'emergency room'], lead: ['hospital'] },
  { words: ['eye doctor', 'eye exam', 'optometrist'], loose: ['glasses', 'eyeglasses', 'eye care', 'contact lenses'], search: 'optometr', label: 'Eye doctors', category: HEALTH, terms: ['optometr', 'optical', 'eye exam'], page: 'eye-doctors' },
  { words: ['chiropractor'], search: 'chiropract', label: 'Chiropractors', category: HEALTH },
  { words: ['physical therapist', 'physical therapy'], search: 'physical therap', label: 'Physical therapy', category: HEALTH, terms: ['physical therap', 'rehabilitation'] },
  { words: ['senior care', 'caregiver', 'elder care', 'home care'], search: 'senior care', label: 'Senior & home care', category: HEALTH, page: 'senior-care', terms: ['senior', 'home care', 'caregiver'] },
  { words: ['fitness center'], loose: ['gym', 'fitness', 'workout'], search: 'fitness', label: 'Gyms & fitness', category: HEALTH, terms: ['gym', 'fitness', 'crossfit', 'workout'], page: 'gyms' },
  { words: ['child care', 'childcare'], search: 'child care', label: 'Child care', category: 'Education', terms: ['child care', 'childcare', 'daycare', 'day care'] },
  { words: ['preschool'], search: 'preschool', label: 'Preschools', category: 'Education', page: 'preschools' },
  { words: ['massage'], search: 'massage', label: 'Massage', page: 'massage' },
  { words: ['birthday cake', 'custom cake', 'wedding cake', 'baker', 'bakery'], loose: ['cake', 'cakes'], search: 'bakery', label: 'Bakeries', terms: ['bakery', 'bakeries', 'home baker', 'cake', 'cupcake', 'panaderia', 'panadería', 'pasteleria', 'pastelería'], page: 'bakeries' },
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
  { words: ['locksmith', 'locked out', 'locked keys', 'keys locked', 'locked my keys', 'keys in car', 'keys in the car', 'lost car key', 'key copy', 'copy a key', 'copy of a key', 'key made', 'keys made', 'car key', 'key fob', 'rekey', 'change locks',
    'change my locks'], loose: ['keys'], search: 'locksmith', label: 'Locksmiths', page: 'locksmiths' },
  { words: ['tow truck', 'towing', 'roadside assistance'], search: 'towing', label: 'Towing', category: 'Automotive', page: 'towing' },
  { words: ['mechanic', 'car repair', 'auto repair', 'fix my car', 'brake repair', 'check engine', 'check engine light', 'engine light', 'overheating', 'car won t start', 'car wont start', 'car not starting', 'car trouble'], loose: ['brakes', 'brake', 'auto shop', 'car mechanic', 'auto mechanic'], search: 'auto repair', label: 'Car repair', category: 'Automotive', terms: ['auto repair', 'car repair', 'mechanic', 'brakes'], page: 'auto-repair' },
  { words: ['car battery', 'dead battery', 'jump start', 'battery died'], loose: ['battery'], search: 'battery', label: 'Car batteries & jump starts', category: 'Automotive', terms: ['battery', 'batteries', 'jump start', 'roadside'] },
  { words: ['windshield', 'auto glass', 'car window'], search: 'auto glass', label: 'Windshields & auto glass', terms: ['auto glass', 'windshield'] },
  { words: ['body shop', 'dent repair', 'auto body', 'collision repair', 'bumper repair', 'bumper', 'car accident repair', 'car paint'], loose: ['dent', 'dents'], search: 'collision', label: 'Body shops & collision repair', category: 'Automotive', terms: ['collision', 'auto body', 'body shop', 'dents'], page: 'collision-repair' },
  { words: ['window tint', 'window tinting', 'tint my car', 'tint my windows', 'tinted windows'], loose: ['tint', 'tinting'], search: 'tint', label: 'Window tinting', terms: ['window tint', 'tinting', 'tints'], page: 'window-tinting' },
  { words: ['car dealer', 'car dealership', 'buy a car'], loose: ['used car', 'used cars'], search: 'dealer', label: 'Car dealers', category: 'Automotive', terms: ['dealer', 'used cars'], page: 'car-dealers' },
  { words: ['car rental', 'rental car', 'rent a car'], search: 'rent-a-car', label: 'Car rental', terms: ['rent-a-car', 'car rental'] },
  { words: ['truck rental', 'rent a truck', 'u haul', 'uhaul', 'rent a moving truck'], search: 'truck rental', label: 'Truck rental', terms: ['truck rental', 'u-haul'] },
  { words: ['gas station'], loose: ['gas', 'fuel', 'gasoline'], search: 'gas station', label: 'Gas stations', terms: ['gas station', 'gasoline', 'fuel station'] },
  { words: ['oil change'], search: 'oil change', label: 'Oil changes', category: 'Automotive', page: 'oil-change' },
  { words: ['car wash'], search: 'car wash', label: 'Car washes', category: 'Automotive', page: 'car-washes' },
  { words: ['smog', 'smog check', 'smog test'], search: 'smog', label: 'Smog checks', category: 'Automotive', page: 'smog-check' },
  { words: ['flat tire', 'tire shop', 'new tires'], loose: ['tire', 'tires'], search: 'tire', label: 'Tires', category: 'Automotive', page: 'tires' },
  { words: ['car stereo', 'car radio'], search: 'stereo', label: 'Car stereo', terms: ['stereo', 'car audio'] },
  { words: ['airport ride', 'airport shuttle', 'ride to the airport'], search: 'airport shuttle', label: 'Airport rides', terms: ['airport shuttle', 'airporter'], page: 'airport-shuttles' },
  { words: ['fence', 'fencing'], search: 'fence', label: 'Fence work', category: 'Home Services', terms: ['fence', 'fencing'], page: 'fencing' },
  { words: ['painter', 'house painting', 'paint my house'], search: 'painting', label: 'Painting', category: 'Home Services', page: 'painting' },
  { words: ['tree trimming', 'tree removal', 'tree service', 'tree trimmer', 'cut down a tree', 'tree fell', 'fallen tree', 'dead tree', 'stump removal', 'stump grinding', 'stump'], search: 'tree service', label: 'Tree service', category: 'Home Services', terms: ['tree service', 'tree trimming', 'tree removal', 'tree care'], page: 'tree-service' },
  { words: ['general contractor', 'kitchen remodel', 'bathroom remodel', 'remodeling'], loose: ['contractor', 'remodel'], search: 'remodel', label: 'Remodeling', category: 'Home Services', terms: ['remodel', 'general contractor', 'renovation'], page: 'remodeling' },
  { words: ['broken window', 'window replacement', 'window repair', 'window glass', 'cracked window', 'new windows', 'window installation', 'broken glass'], search: 'window replacement', label: 'Windows & glass', category: 'Home Services', terms: ['glass', 'window replacement', 'window installation', 'window repair', 'replacement windows'] },
  { words: ['water damage', 'flood damage', 'fire damage', 'mold removal', 'black mold', 'flooded'], loose: ['mold'], search: 'water damage', label: 'Water, fire & mold cleanup', category: 'Home Services', terms: ['water damage', 'restoration', 'servpro', 'mold remediation', 'mold removal'] },
  { words: ['storage unit', 'self storage', 'mini storage', 'storage space', 'rv storage', 'boat storage'], loose: ['storage'], search: 'self storage', label: 'Storage units', terms: ['self storage', 'self-storage', 'mini storage', 'storage unit'], page: 'self-storage' },
  { words: ['solar cleaning', 'clean solar panels', 'clean my solar panels', 'solar panel cleaning'], search: 'solar panel cleaning', label: 'Solar panel cleaning', category: 'Home Services', page: 'solar-panel-cleaning' },
  { words: ['flooring'], search: 'flooring', label: 'Flooring' },
  { words: ['concrete'], search: 'concrete', label: 'Concrete', page: 'concrete' },
  { words: ['appliance', 'appliance repair', 'refrigerator', 'fridge', 'dishwasher', 'washing machine', 'dryer repair', 'washer repair', 'washer won t', 'washer wont', 'washer not', 'washer leaking', 'washer broke',
    'dryer won t', 'dryer wont', 'dryer not', 'dryer broke', 'freezer', 'oven repair', 'oven not', 'stove repair', 'stove not', 'ice maker', 'microwave repair'], loose: ['washer', 'dryer', 'oven', 'stove'], search: 'appliance', label: 'Appliance repair', category: 'Home Services', page: 'appliance-repair' },
  { words: ['pool service', 'pool cleaning', 'pool cleaner'], search: 'pool service', label: 'Pool service', category: 'Home Services', terms: ['pool service', 'pool cleaning', 'pool maintenance'], page: 'pool-service' },
  { words: ['sprinkler', 'sprinkler repair', 'irrigation'], search: 'sprinkler', label: 'Sprinklers', terms: ['sprinkler', 'irrigation'], page: 'sprinkler-repair' },
  { words: ['drywall', 'sheetrock', 'hole in the wall', 'hole in my wall', 'hole in the ceiling'], search: 'drywall', label: 'Drywall' },
  { words: ['notary', 'notaries', 'notarize', 'notarized'], search: 'notary', label: 'Notaries' },
  { words: ['ship a package', 'mail a package', 'send a package', 'ups store', 'fedex', 'print documents', 'print shop', 'print something', 'make copies', 'printing', 'send a fax'], loose: ['ups', 'shipping', 'print', 'copies', 'fax', 'mailbox'], search: 'shipping',
    label: 'Shipping & printing', category: 'Retail', terms: ['shipping', 'printing', 'print shop', 'ups store', 'fedex', 'mailbox'], page: 'shipping-printing' },
  { words: ['alterations', 'tailor', 'seamstress', 'hem pants', 'hem my pants', 'hem a dress', 'sewing'], loose: ['hem', 'alteration'], search: 'alteration', label: 'Alterations & tailors', terms: ['alteration', 'tailor', 'seamstress'] },
  { words: ['dry cleaner', 'dry cleaning', 'dry cleaners'], search: 'dry clean', label: 'Dry cleaners' },
  { words: ['tax preparer', 'tax preparation', 'accountant', 'bookkeeper', 'tax help'], loose: ['tax', 'taxes', 'cpa'], search: 'tax', label: 'Tax & accounting', category: 'Retail', terms: ['tax', 'accounting', 'bookkeep'], page: 'tax-accounting' },
  { words: ['real estate agent', 'realtor'], search: 'realt', label: 'Real estate agents', category: 'Real Estate', terms: ['realtor', 'realty', 'real estate'], page: 'real-estate-agents' },
  { words: ['car insurance', 'home insurance', 'insurance agent', 'auto insurance'], search: 'insurance', label: 'Insurance', page: 'insurance' },
  { words: ['laundromat'], loose: ['laundry'], search: 'laundry', label: 'Laundromats', terms: ['laundry', 'laundromat'] },
  { words: ['florist', 'flower shop'], loose: ['flowers'], search: 'floral', label: 'Florists', category: 'Retail', terms: ['florist', 'floral', 'flower'], page: 'florists' },
  { words: ['lawyer', 'attorney', 'law firm'], search: 'lawyer', label: 'Lawyers', category: 'Retail', terms: ['lawyer', 'attorney', 'law office'], page: 'lawyers' },
  { words: ['driving school', 'driving lesson', 'drivers ed', 'driver education'], search: 'driving school', label: 'Driving schools', category: 'Education', terms: ['driving school', 'driving lesson', 'driver training'], page: 'driving-schools' },
  { words: ['counselor', 'counseling', 'marriage counselor', 'family therapist', 'child therapist'], loose: ['therapist', 'therapy'], search: 'counseling', label: 'Therapists & counseling', category: HEALTH, terms: ['counseling', 'therapist'], page: 'therapists' },
  { words: ['dermatologist', 'skin doctor'], search: 'dermatolog', label: 'Skin doctors', category: HEALTH, page: 'dermatologists' },
  { words: ['phone repair', 'computer repair', 'laptop repair', 'iphone repair', 'cell phone repair', 'cracked screen', 'phone screen', 'cracked phone', 'broken phone', 'fix my phone', 'fix my computer', 'computer is slow',
    'slow computer', 'computer help', 'computer virus'], loose: ['computer', 'laptop'], search: 'phone repair', label: 'Phone & computer repair', terms: ['phone repair', 'computer', 'electronics repair', 'repairall'] },
  { words: ['bike shop', 'bike repair', 'bicycle repair'], loose: ['bike', 'bicycle'], search: 'bicycle', label: 'Bikes', category: 'Retail', terms: ['bicycle', 'bike'] },
  { words: ['bounce house'], search: 'bounce house', label: 'Bounce houses', terms: ['bounce house', 'jumper'] },
  { words: ['table rental', 'chair rental', 'party rental', 'tables and chairs', 'tent rental'], search: 'party rental', label: 'Party rentals', terms: ['party rental', 'table and chair', 'tables and chairs'], page: 'party-rentals' },
  { words: ['party venue', 'event venue', 'banquet hall', 'party place', 'wedding venue', 'event hall', 'party hall', 'birthday party place', 'birthday party venue', 'baby shower venue', 'quinceanera hall'], search: 'banquet', label: 'Party & event spaces',
    terms: ['banquet', 'event space', 'event hall', 'private event', 'private parties', 'birthday parties'] },
  { words: ['piano lesson', 'guitar lesson', 'music lesson', 'violin lesson', 'drum lesson', 'voice lesson', 'singing lesson', 'piano teacher', 'music school'], search: 'music lessons', label: 'Music lessons', terms: ['music lesson', 'piano lesson', 'guitar lesson', 'violin lesson', 'music school', 'music academy'], page: 'music-lessons' },
  { words: ['grocery store', 'groceries', 'supermarket', 'grocery shopping'], loose: ['grocery'], search: 'grocery', label: 'Grocery stores', terms: ['grocery', 'groceries', 'supermarket', 'super market', 'safeway', 'walmart', 'sprouts', 'costco'] },
  { words: ['butcher', 'butcher shop', 'meat market', 'halal meat'], loose: ['meat'], search: 'butcher', label: 'Butchers & meat markets', terms: ['butcher', 'meats', 'meat market', 'meat corner', 'carniceria', 'carnicería'] },
  { words: ['clothing store', 'clothes store', 'kids clothes', 'baby clothes'], loose: ['clothes', 'clothing'], search: 'clothing', label: 'Clothing stores', category: 'Retail', page: 'clothing-stores' },
  { words: ['furniture store', 'mattress store', 'buy a couch', 'buy a bed', 'buy a mattress'], loose: ['furniture', 'mattress'], search: 'furniture', label: 'Furniture stores', category: 'Retail', terms: ['furniture', 'mattress'], page: 'furniture-stores' },
  { words: [], loose: ['pho', 'pho soup', 'vietnamese food', 'banh mi'], search: 'vietnamese', label: 'Pho & Vietnamese food', category: FOOD, terms: ['vietnamese', 'pho', 'banh mi'] },
  { words: [], loose: ['ramen', 'ramen noodles', 'japanese food', 'japanese', 'hibachi', 'teriyaki'], search: 'ramen', label: 'Ramen, sushi & Japanese food', category: FOOD, terms: ['ramen', 'japanese', 'sushi', 'hibachi', 'teppanyaki', 'teriyaki'] },
  { words: [], loose: ['thai', 'thai food', 'pad thai'], search: 'thai', label: 'Thai food', category: FOOD },
  { words: [], loose: ['chinese', 'chinese food', 'dim sum', 'chow mein'], search: 'chinese', label: 'Chinese food', category: FOOD, terms: ['chinese', 'dim sum'] },
  { words: [], loose: ['mexican', 'mexican food', 'burritos', 'burrito'], related: ['birria', 'tamales', 'menudo', 'pozole', 'carnitas', 'enchiladas', 'tortas', 'quesadilla'], search: 'mexican', label: 'Mexican food', category: FOOD, terms: ['mexican', 'taqueria', 'taquería', 'taco', 'burrito'] },
  { words: [], loose: ['indian', 'indian food', 'punjabi food'], related: ['samosa', 'butter chicken', 'tandoori', 'naan'], search: 'indian', label: 'Indian food', category: FOOD, terms: ['indian', 'punjabi', 'biryani', 'curry'] },
  { words: [], loose: ['wings', 'chicken wings', 'buffalo wings'], search: 'wings', label: 'Wings', category: FOOD, terms: ['wings', 'wingstop'] },
  { words: [], loose: ['bbq', 'barbecue', 'barbeque', 'bar b q', 'ribs', 'brisket'], search: 'bbq', label: 'BBQ', category: FOOD, terms: ['bbq', 'barbecue', 'barbeque'] },
  { words: [], loose: ['seafood', 'fish and chips', 'shrimp'], search: 'seafood', label: 'Seafood', category: FOOD, terms: ['seafood', 'shrimp', 'crab', 'fish'] },
  { words: [], loose: ['date night', 'dinner', 'romantic dinner', 'nice dinner', 'dinner tonight'], search: 'dinner', label: 'Places for dinner', category: FOOD, terms: ['dinner', 'steak', 'seafood', 'italian', 'bistro', 'sushi', 'thai', 'grill'] },
  { words: [], loose: ['restaurant', 'restaurants', 'places to eat', 'where to eat', 'food'], search: 'restaurant', label: 'Restaurants', category: FOOD, terms: [] },
  { words: ['car upholstery', 'auto upholstery', 'car seat repair', 'seat repair', 'headliner', 'upholstery', 'reupholster', 'reupholstery'], search: 'upholstery', label: 'Upholstery', terms: ['upholstery shop', 'upholstery for', 'upholstery repair', 'custom upholstery', 'auto upholstery', 'car upholstery', 'furniture upholstery', 'reupholster'] },
  { words: ['embroidery', 'embroidered', 'custom shirts', 'custom t shirts', 'custom hats', 'screen printing', 'shirt printing', 't shirt printing'], search: 'embroidery', label: 'Embroidery & custom shirts', terms: ['embroider', 'screen print', 'custom shirts', 'custom apparel', 't-shirt'] },
  { words: ['speech therapy', 'speech therapist', 'speech delay'], search: 'speech therap', label: 'Speech therapy', terms: ['speech therap', 'speech-language', 'speech and language'] },
  { words: ['autism', 'autism therapy', 'aba therapy'], loose: ['aba'], search: 'autism', label: 'Autism services', terms: ['autism', 'aba therapy', 'behavior analysis'] },
  { words: ['psychiatrist', 'psychiatry'], search: 'psychiatr', label: 'Psychiatrists', category: HEALTH },
  { words: ['sleep apnea', 'sleep study', 'sleep doctor', 'cpap'], search: 'sleep', label: 'Sleep care', category: HEALTH, terms: ['sleep apnea', 'sleep stud', 'sleep medicine', 'cpap'] },
  { words: ['feed store', 'horse feed', 'chicken feed', 'animal feed', 'hay for sale'], search: 'feed store', label: 'Feed stores', terms: ['feed store', 'animal feed', 'livestock feed', 'feed and', 'feed &'] },
  { words: ['sign shop', 'sign maker', 'yard signs', 'business signs', 'banner printing', 'vinyl banner'], loose: ['signs', 'banners'], search: 'sign shop', label: 'Sign shops', terms: ['sign shop', 'signs', 'signage', 'banners'] },
  { words: ['trophies', 'trophy', 'trophy shop', 'engraving'], loose: ['awards', 'plaques'], search: 'troph', label: 'Trophies & engraving', terms: ['trophies', 'trophy', 'engraving'] },
  { words: ['pawn shop', 'pawnshop'], loose: ['pawn', 'sell gold', 'sell my gold'], search: 'pawn', label: 'Pawn shops', terms: ['pawn'] },
  { words: ['dialysis', 'kidney dialysis'], search: 'dialysis', label: 'Dialysis' },
  { words: ['adult day program', 'adult day care', 'adult daycare'], search: 'adult day', label: 'Adult day programs', terms: ['adult day'] },
  { words: ['memory care', 'dementia care', 'alzheimers care', 'assisted living', 'nursing home', 'senior living'], search: 'memory care', label: 'Senior living & memory care', terms: ['memory care', 'assisted living', 'senior living', 'skilled nursing', 'nursing home'] },
  { words: ['golf course', 'golf lesson', 'driving range'], loose: ['golf', 'golfing'], search: 'golf', label: 'Golf', terms: ['golf'] },
  { words: ['rv repair', 'rv service', 'trailer repair', 'motorhome repair', 'camper repair'], search: 'rv repair', label: 'RV repair', terms: ['rv repair', 'rv service', 'trailer repair'] },
  { words: ['water store', 'water refill', 'refill water', 'alkaline water', 'purified water'], search: 'water store', label: 'Water stores', terms: ['water store', 'purified water', 'alkaline water', 'drinking water'] },
  { words: ['boat repair', 'boat mechanic', 'boat service', 'fix my boat', 'outboard repair', 'jet ski repair', 'jet ski'], search: 'boat repair', label: 'Boat & jet ski repair', terms: ['jet ski', 'boat repair', 'boat service', 'marine repair', 'marine service', 'outboard'] },
  { words: ['welder', 'welding', 'metal fabrication'], search: 'welding', label: 'Welding', terms: ['welding', 'welder', 'metal fabrication'] },
  { words: ['travel agent', 'travel agency', 'book a cruise'], search: 'travel agen', label: 'Travel agents' },
  { words: ['horse riding', 'horseback riding', 'horse lesson', 'riding lesson'], search: 'horse', label: 'Horse riding', terms: ['horseback', 'horse riding', 'riding lessons', 'equestrian'] },
  { words: ['movie theater', 'movie theatre'], loose: ['movies', 'movie', 'cinema', 'theater', 'movies near me'], search: 'movie theater', label: 'Movie theaters', terms: ['movie theater', 'movie theatre', 'cinema'] },
  { words: ['pumpkin patch', 'corn maze'], loose: ['pumpkins'], search: 'pumpkin', label: 'Pumpkin patches', terms: ['pumpkin patch', 'corn maze', 'pumpkins'] },
  { words: ['video production', 'videographer', 'wedding video'], search: 'video production', label: 'Video production', terms: ['video production', 'videograph'] },
  { words: ['botox', 'lip filler', 'dermal filler', 'fillers', 'med spa', 'medspa', 'medical spa', 'laser hair removal', 'microneedling'], search: 'med spa', label: 'Botox & med spas', terms: ['botox', 'med spa', 'medspa', 'medical spa'], page: 'med-spas' },
  { words: ['title company', 'title insurance', 'escrow', 'escrow company', 'escrow officer'], search: 'title company', label: 'Title & escrow companies', terms: ['title company', 'title insurance', 'escrow', 'american title'] },
  { words: ['appraiser', 'home appraisal', 'house appraisal', 'appraisal'], search: 'apprais', label: 'Appraisers' },
  { words: ['home inspector', 'home inspection', 'house inspector', 'house inspection'], search: 'home inspection', label: 'Home inspectors', terms: ['home inspect', 'home and roof inspect', 'house inspect', 'property inspect', 'inspections &'] },
  { words: ['chimney sweep', 'chimney cleaning', 'chimney', 'fireplace cleaning', 'clean my fireplace', 'fireplace repair'], search: 'chimney', label: 'Chimney & fireplace', terms: ['chimney', 'fireplace'] },
  { words: ['orthopedic', 'orthopedist', 'bone doctor', 'knee doctor', 'sports medicine'], search: 'orthopedic', label: 'Bone & joint doctors', category: HEALTH, terms: ['orthopedic', 'orthopaedic'] },
  { words: ['cardiologist', 'heart doctor', 'cardiology'], search: 'cardiolog', label: 'Heart doctors', category: HEALTH },
  { words: ['urologist', 'urology', 'kidney doctor', 'bladder doctor'], search: 'urolog', label: 'Urologists', category: HEALTH },
  { words: ['allergist', 'allergy doctor', 'allergy test', 'allergy shot'], loose: ['allergies', 'allergy'], search: 'allerg', label: 'Allergy doctors', category: HEALTH, terms: ['allergist', 'allergy', 'allergies'] },
  { words: ['pain management', 'pain doctor', 'pain clinic'], search: 'pain management', label: 'Pain management', category: HEALTH, terms: ['pain management', 'pain clinic', 'pain & spine', 'pain and spine'] },
  { words: ['obgyn', 'ob gyn', 'gynecologist', 'gynecology', 'obstetrician', 'women s doctor', 'womens doctor', 'women s health', 'pregnancy doctor', 'prenatal care', 'pap smear'], search: 'obgyn', label: 'OB-GYNs & women’s health', category: HEALTH,
    terms: ['obgyn', 'ob-gyn', 'ob/gyn', 'gynecolog', 'obstetric', "women's health"] },
  { words: ['medical supplies', 'medical supply', 'medical equipment', 'wheelchair', 'walker for seniors', 'crutches', 'hospital bed'], search: 'medical suppl', label: 'Medical supplies', terms: ['medical suppl', 'medical equipment'] },
  { words: ['immigration medical exam', 'immigration exam', 'immigration physical', 'civil surgeon', 'green card medical exam', 'green card exam'], search: 'immigration medical', label: 'Immigration medical exams', terms: ['immigration medical', 'immigration exam', 'immigration physical', 'civil surgeon'] },
  { words: ['financial advisor', 'financial adviser', 'financial planner', 'retirement planning', 'investment advisor'], search: 'financial advis', label: 'Financial advisors', terms: ['financial advis', 'financial plan', 'retirement planning', 'wealth management'] },
  { words: ['poke bowl'], loose: ['poke'], search: 'poke', label: 'Poke', category: FOOD, terms: ['poke bowl', 'poke', 'poké'] },
  { words: ['trampoline park', 'trampoline', 'jump park'], search: 'trampoline', label: 'Trampoline parks' },
  { words: ['beauty school', 'cosmetology school', 'barber school', 'nail school'], search: 'beauty school', label: 'Beauty schools', terms: ['beauty school', 'beauty college', 'cosmetology', 'barber school', 'barber college'] },
  { words: ['party bus', 'limo', 'limousine', 'limo service'], search: 'party bus', label: 'Party buses & limos', terms: ['party bus', 'limousine', 'limo service'] },
  { words: ['staffing agency', 'temp agency', 'employment agency', 'staffing', 'job agency'], loose: ['job', 'jobs', 'find a job', 'find work', 'hiring', 'now hiring', 'work'], search: 'staffing', label: 'Staffing agencies', terms: ['staffing', 'employment agency', 'temp agency'] },
  { words: ['powder coating', 'powder coat', 'sandblasting', 'sand blasting', 'media blasting'], search: 'powder coat', label: 'Powder coating & sandblasting', terms: ['powder coat', 'sandblast', 'media blast'] },
  { words: ['recycling center', 'scrap metal', 'recycle cans', 'can recycling', 'recycle bottles', 'landfill', 'transfer station', 'city dump', 'dump near me'], loose: ['dump', 'the dump', 'recycle'], search: 'recycling center', label: 'Recycling centers & dumps', terms: ['recycling center', 'scrap metal', 'landfill', 'transfer station', 'buyback'] },
  { words: ['bathtub refinishing', 'tub refinishing', 'bathtub reglazing', 'tub reglazing', 'resurface tub', 'bathtub resurfacing'], search: 'bathtub refinish', label: 'Bathtub refinishing', terms: ['tub refinish', 'tub resurfac', 'reglazing', 'tub and tile', 'tub & tile'] },
  { words: ['cell phone store', 'phone store', 'buy a phone', 'new phone', 'phone carrier'], loose: ['cell phone', 'cell phones'], search: 'cell phone store', label: 'Cell phone stores', terms: ['cell phone store', 'phone store', 'verizon', 't-mobile', 'metro by', 'cricket wireless', 'at&t', 'boost mobile'] },
  { words: ['internet provider', 'internet service', 'home internet', 'wifi provider', 'cable internet', 'internet company'], loose: ['internet', 'wifi'], search: 'internet provider', label: 'Internet providers', terms: ['internet provider', 'internet service', 'home internet', 'fiber internet', 'xfinity', 'comcast'] },
  { words: [], loose: ['hotel', 'hotels', 'motel', 'motels', 'place to stay', 'places to stay', 'lodging'], search: 'hotel', label: 'Hotels & motels', terms: ['motel', 'inn & suites', 'inn and suites', 'extended stay'] },
  { words: ['bookstore', 'book store', 'comic books', 'used books'], loose: ['books'], search: 'bookstore', label: 'Bookstores', terms: ['bookstore', 'book store', 'comic books'] },
  { words: ['adu', 'granny flat', 'in law unit', 'mother in law suite', 'house plans', 'home plans', 'home designer', 'drafting'], search: 'house plans', label: 'Home plans & ADUs', terms: ['adu', 'adus', 'house plans', 'home plans'] },
  { words: ['surgery center', 'outpatient surgery'], loose: ['surgery', 'surgeon'], search: 'surgery center', label: 'Surgery centers', category: HEALTH, terms: ['surgery center', 'outpatient surgery'] },
  { words: ['robotics', 'coding class', 'coding for kids', 'lego class', 'stem class'], search: 'robotics', label: 'Coding & robotics classes', category: 'Education', terms: ['robotics', 'coding', 'code ninjas'] },
  { words: ['musical instrument', 'music store', 'guitar store', 'guitar shop', 'buy a guitar', 'instrument repair', 'guitar repair', 'violin repair'], search: 'music store', label: 'Music stores', terms: ['music store', 'musical instrument', 'instrument repair'] },
  { words: ['magician', 'magic show', 'balloon artist', 'balloon twister', 'balloon twisting', 'balloon animals', 'clown'], search: 'magic show', label: 'Magicians & balloon artists', terms: ['magician', 'magic show', 'balloon artist', 'balloon twist', 'clown entertainment'] },
  { words: ['face painting', 'face painter', 'face paint'], search: 'face painting', label: 'Face painting', terms: ['face paint'] },
  { words: ['party entertainer', 'party entertainment', 'kids entertainer', 'birthday entertainment'], search: 'party entertainment', label: 'Party entertainers', terms: ['magic show', 'balloon twist', 'face paint', 'clown entertainment'] },
  { words: ['cheerleading', 'cheer team', 'cheer class', 'youth cheer', 'cheer squad'], loose: ['cheer', 'cheerleader'], search: 'cheer', label: 'Cheer teams & classes', category: 'Education', terms: ['cheer'] },
  { words: ['campground', 'camping', 'rv park', 'rv campground', 'tent camping', 'campsite', 'camp site'], search: 'campground', label: 'Campgrounds & RV parks', terms: ['campground', 'rv park', 'tent camping'] },
  { words: ['golf simulator', 'indoor golf', 'virtual golf'], search: 'golf simulator', label: 'Golf simulators', terms: ['golf simulator', 'indoor golf'] },
  { words: ['batting cage', 'batting practice'], search: 'batting cage', label: 'Batting cages' },
  { words: ['indoor playground', 'play place', 'play cafe', 'toddler play area', 'indoor play'], search: 'indoor play', label: 'Indoor playgrounds', terms: ['indoor playground', 'indoor play'] },
  { words: ['rage room', 'smash room', 'break room', 'splatter room', 'paint splatter'], search: 'rage room', label: 'Rage & splatter rooms', terms: ['rage room', 'splatter room'] },
  { words: ['go kart', 'go karts', 'go karting', 'kart racing'], search: 'karting', label: 'Go karts', terms: ['karting', 'go kart', 'go-kart'] },
  { words: ['water park', 'waterpark', 'water slides'], search: 'water park', label: 'Water parks', terms: ['water park', 'waterpark'] },
  { words: ['gastroenterologist', 'gastroenterology', 'stomach doctor', 'colonoscopy', 'gi doctor', 'digestive doctor'], search: 'gastroenterolog', label: 'Stomach & digestion doctors', category: HEALTH },
  { words: ['plastic surgeon', 'plastic surgery', 'cosmetic surgery', 'cosmetic surgeon', 'tummy tuck'], search: 'plastic surg', label: 'Plastic surgeons', category: HEALTH, terms: ['plastic surg', 'cosmetic surg'] },
  { words: ['mri', 'mri scan'], search: 'mri', label: 'MRI scans', category: HEALTH, terms: ['mri', 'mris'] },
  { words: ['ultrasound'], search: 'ultrasound', label: 'Ultrasounds', category: HEALTH },
  { words: ['mammogram', 'x ray', 'xray', 'imaging center', 'radiology'], loose: ['imaging'], search: 'imaging center', label: 'X-ray & imaging centers', category: HEALTH, terms: ['imaging center', 'mammogram', 'radiology'] },
  { words: ['drug rehab', 'alcohol rehab', 'addiction treatment', 'addiction help', 'drug treatment', 'suboxone', 'methadone', 'methadone clinic', 'sober living', 'detox center'], loose: ['rehab', 'addiction', 'detox'], search: 'addiction', label: 'Addiction treatment', category: HEALTH, terms: ['addiction'] },
  { words: ['occupational medicine', 'work injury', 'workers comp doctor', 'hurt at work', 'injured at work'], search: 'occupational medic', label: 'Work injury clinics', category: HEALTH },
  { words: ['web design', 'web designer', 'website design', 'website designer', 'build a website', 'make a website'], loose: ['website'], search: 'web design', label: 'Website designers', terms: ['web design', 'website design', 'websites'] },
  { words: ['marketing', 'marketing agency', 'social media marketing', 'social media manager', 'graphic designer', 'graphic design', 'logo design', 'branding'], search: 'marketing', label: 'Marketing & design', category: 'Retail', terms: ['marketing', 'branding', 'graphic design', 'social media'] },
  { words: ['it support', 'tech support', 'computer support', 'it company', 'it services', 'cybersecurity'], search: 'it support', label: 'IT support', category: 'Retail', terms: ['it support', 'cybersecurity', 'computer support'] },
  { words: ['security guard', 'security company', 'event security'], search: 'security guard', label: 'Security guards', terms: ['security guard', 'private security'] },
  { words: ['security camera', 'home security', 'alarm system', 'burglar alarm', 'camera installation'], search: 'security systems', label: 'Security cameras & alarms', terms: ['security system', 'security camera', 'alarm system'] },
  { words: ['private investigator', 'private detective'], loose: ['detective'], search: 'investigat', label: 'Private investigators', terms: ['private investigat', 'investigation services'] },
  { words: ['estate sale', 'downsizing', 'senior moving'], search: 'estate sale', label: 'Estate sales & downsizing' },
  { words: ['medicare', 'medicare insurance', 'medicare plan'], search: 'medicare', label: 'Medicare insurance', terms: ['medicare'] },
  { words: ['health insurance', 'life insurance'], search: 'life insurance', label: 'Health & life insurance', terms: ['health insurance', 'life insurance'] },
  { words: ['home loan', 'mortgage', 'mortgage broker', 'mortgage lender', 'refinance'], search: 'mortgage', label: 'Home loans', terms: ['mortgage', 'home loan', 'home lending'] },
  { words: ['apartments for rent', 'apartment for rent', 'apartment complex', 'rent an apartment'], loose: ['apartment', 'apartments', 'rentals'], search: 'apartment', label: 'Apartments', category: 'Real Estate', terms: ['apartment'] },
  { words: ['new homes', 'home builder', 'new construction homes', 'new houses'], search: 'new homes', label: 'New homes', category: 'Real Estate', terms: ['new homes', 'home builder', 'homebuilder'] },
  { words: ['copier', 'copy machine', 'printer repair', 'office equipment'], loose: ['printer'], search: 'copier', label: 'Copiers & office printers', terms: ['copier', 'office equipment'] },
  { words: ['car wrap', 'vehicle wrap', 'vinyl wrap', 'truck wrap'], search: 'car wrap', label: 'Car wraps', terms: ['car wrap', 'vehicle wrap', 'vinyl wrap', 'signs and wraps'] },
  { words: ['trailer dealer', 'buy a trailer', 'utility trailer', 'horse trailer', 'cargo trailer', 'trailer parts'], loose: ['trailer', 'trailers'], search: 'trailer dealer', label: 'Trailer dealers', category: 'Automotive', terms: ['trailer dealer', 'trailers'] },
  { words: ['steel supply', 'metal supply', 'sheet metal', 'buy steel', 'steel tubing'], loose: ['steel'], search: 'steel', label: 'Steel & metal supply', terms: ['metal supplier', 'steel tubing', 'sheet metal'] },
  { words: ['porta potty', 'porta potties', 'portable toilet', 'portable restroom', 'restroom trailer', 'bathroom trailer'], search: 'restroom trailer', label: 'Portable restrooms', terms: ['restroom trailer', 'portable toilet', 'porta pott', 'portable restroom'] },
  { words: ['acting class', 'acting lesson', 'theater class', 'community theater', 'drama class', 'acting'], search: 'theater', label: 'Theater & acting', category: 'Education', terms: ['community theater', 'theater classes', 'theater arts', 'acting class'] },
  { words: ['fast food'], search: 'burger', label: 'Fast food', category: 'Restaurants', terms: ['fast food', 'burger', 'drive-thru'] },
]

export type LocalRequest = { label: string; city: string | null; service?: ServiceKey; tag?: string; search?: string; category?: string
  terms?: readonly string[]; tags?: readonly string[]; words?: string; instead?: string; lead?: readonly string[] }

// Accents go too, so "mecánico" and "mecanico" are one word.
const clean = (value: string) => ` ${normalizeSearchApostrophes(value).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim()} `

const CITY_WORDS = [...RELAUNCH_CITY_NAMES.map(name => [name.toLowerCase(), name] as const),
  ['mtn house', 'Mountain House'] as const, ['river islands', 'Lathrop'] as const]

// "house cleaning" must not be read out of "Mountain House cleaning", so cities go first.
export const cleanWords = clean

export function splitCity(text: string) {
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
const needOf = ({ words, search, label, category, terms, page, instead, lead, loose }: Need): Omit<LocalRequest, 'city'> => {
  const service = SERVICE_PAGES.find(item => item.key === page)
  return { label, search, category, instead, lead, words: words[0] ?? search, terms: terms ?? [search], 
    // A checked label counts too when it is one of these words, such as "welding" on a shop that never says it.
    tags: [...new Set([...(service ? serviceTags(service) : []), ...words, ...(loose ?? []), ...(terms ?? [search])])] }
}
const ENGLISH: readonly Phrase[] = [
  ...SERVICE_CHOICES.flatMap(item => [...serviceTerms(item.key), ...(SERVICE_PHRASES[item.key] ?? [])]
    .map(term => clean(term).trim()).filter(term => !TOO_VAGUE.has(term))
    .map(term => [term, { label: item.label, service: item.key, tag: item.tag }] as const)),
  ...SEARCH_NEEDS.flatMap(need => need.words.map(term => [term, needOf(need)] as const)),
]
const LOOSE: readonly Phrase[] = SEARCH_NEEDS.flatMap(need => (need.loose ?? []).map(term => [term, needOf(need)] as const))
const RELATED: readonly Phrase[] = SEARCH_NEEDS.flatMap(need => (need.related ?? []).map(term => [term, needOf(need)] as const))
const MEANING = new Map([...LOOSE, ...ENGLISH])
const inSpanish = (words: Record<string, readonly string[]>): Phrase[] => Object.entries(words).flatMap(([english, spanish]) => {
  const need = MEANING.get(english)
  return need ? spanish.map(term => [term, need] as const) : []
})
const PHRASES: readonly Phrase[] = [...ENGLISH, ...RELATED, ...inSpanish(SPANISH)].sort((a, b) => b[0].length - a[0].length)
const WHOLE = new Map<string, Omit<LocalRequest, 'city'>>([...LOOSE, ...ENGLISH, ...inSpanish(SPANISH), ...inSpanish(SPANISH_LOOSE)])
/** Searches that are known to mean something, for spelling help. */
export const KNOWN_SEARCHES: readonly string[] = [...MEANING.keys()]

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
  + 'honest reliable trusted local emergency recommend recommendation recommendations someone who please open now today company companies service services shop shops place places nearest closest around there').split(' ').concat(SPANISH_FILLER))

/** A search as typed, then without filler words. Cities are left out of both. */
export function wholeText(query: string): string[] {
  const all = splitCity(query).rest.replaceAll('|', ' ').replace(/\s+/g, ' ').trim()
  return [all, all.split(' ').filter(word => !EXTRA.has(word)).join(' ')]
}
// "limpieza de casas" is stored with its "de", which the filler step takes out of a longer search.
const SHORT = new Map([...WHOLE].map(([term, need]) => [term.split(' ').filter(word => !EXTRA.has(word)).join(' '), need] as const).filter(([term]) => term.includes(' ')))

// A search that is only one need, give or take filler and a city. Precise enough to use before the
// literal words, which would answer "doctor" with "The Lock Doctors".
export function wholeNeed(query: string): LocalRequest | null {
  const { city } = splitCity(query)
  for (const text of wholeText(query)) {
    const need = WHOLE.get(text) ?? WHOLE.get(text.replace(/s$/, '')) ?? SHORT.get(text)
    if (need) return { ...need, city }
  }
  return null
}

export function requestHref(request: LocalRequest, fallbackCity: string): string {
  const city = request.city ?? fallbackCity
  const page = request.service && servicePagePath(city, request.service)
  return page || `/directory?${new URLSearchParams({ city, category: 'All', q: request.words ?? request.tag ?? '' })}`
}
