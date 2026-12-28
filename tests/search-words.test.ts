import { test } from 'node:test'
import assert from 'node:assert/strict'
import { matchesNeed, withoutStrayLetters } from '../lib/directory-search'
import { localOrder } from '../lib/listing-order'
import { understandRequest, wholeNeed } from '../lib/local-request'
import { searchHelp } from '../lib/search-help'
import { correctedSearch } from '../lib/search-suggestion'
import { SPANISH, SPANISH_LOOSE } from '../lib/spanish-words'
import { cityHelpLink } from '../lib/navigation'

const label = (text: string) => (wholeNeed(text) ?? understandRequest(text))?.label ?? null

test('problems are read as the job that fixes them', () => {
  for (const [text, want] of [['no hot water', 'Plumbing'], ['outlet not working', 'Electrical services'], ["washer won't drain", 'Appliance repair'],
    ["car won't start", 'Car repair'], ['cracked windshield', 'Windshields & auto glass'], ['locked keys in car', 'Locksmiths'], ['toothache', 'Dentists'],
    ['my dog is sick', 'Veterinary care'], ['get rid of old couch', 'Junk removal & cleanouts'], ['braces', 'Braces & orthodontists'], ['pressure washer', 'Pressure washing'],
    ['birria', 'Mexican food'], ['ship a package', 'Shipping & printing'], ['car upholstery', 'Upholstery'], ['embroidery', 'Embroidery & custom shirts'], ['speech therapist', 'Speech therapy'], ['therapist', 'Therapists & counseling'], ['jobs', 'Staffing agencies'], ['musical instruments', 'Music stores'], ['magician', 'Magicians & balloon artists'], ['party entertainment', 'Party entertainers'], ['cheerleading', 'Cheer teams & classes'],
    ['porta potty', 'Portable restrooms'], ['nursing home', 'Senior living & memory care'], ['toilet repair', 'Plumbing'], ['rv storage', 'Storage units'], ['junk trailer', null], ['face painter', 'Face painting'], ['golf simulator', 'Golf simulators'], ['golf course', 'Golf'], ['medicare insurance', 'Medicare insurance'], ['mri', 'MRI scans'], ['mammogram', 'X-ray & imaging centers'], ['movie theater', 'Movie theaters'], ['granny flat', 'Home plans & ADUs'], ['botox', 'Botox & med spas'], ['title company', 'Title & escrow companies'], ['chimney sweep', 'Chimney & fireplace'], ['home inspector', 'Home inspectors'], ["women's doctor", 'OB-GYNs & women’s health'], ['ob-gyn', 'OB-GYNs & women’s health'], ['dump run', 'Junk removal & cleanouts'], ['trash can cleaning', 'Trash can cleaning'], ['bank', 'Banks & credit unions'], ['blood test', 'Lab testing']] as const) assert.equal(label(text), want, text)
  for (const text of ['put together a team', 'church', 'passport photo', 'room for rent', 'garage sale']) assert.equal(label(text), null, text)
})

test('Spanish words mean the same as the English ones, with or without accents', () => {
  for (const [text, want] of [['plomero', 'Plumbing'], ['Mecánico', 'Car repair'], ['uñas', 'Nail salons'], ['busco niñera', 'Babysitters'], ['necesito un plomero en Tracy', 'Plumbing'],
    ['limpieza de casas en Manteca', 'House cleaning'], ['panadería', 'Bakeries'], ['dentista cerca de mi', 'Dentists']] as const) assert.equal(label(text), want, text)
  assert.equal(wholeNeed('plomero en Tracy')?.city, 'Tracy')
  // Every entry has to point at an English search that exists.
  for (const [english, words] of [...Object.entries(SPANISH), ...Object.entries(SPANISH_LOOSE)]) for (const word of words) assert.ok(wholeNeed(word), `${word} (${english})`)
})

test('misspellings are corrected, and real words we do not know are left alone', () => {
  for (const [typed, want] of [['plumer', 'plumber'], ['electrition', 'electrician'], ['restaraunt', 'restaurant'], ['vetrinarian', 'veterinarian'], ['piza', 'pizza'], ['nail saloon', 'nail salon'],
    ['mecanic tracy', 'mechanic Tracy'], ['cheap laundrymat near me', 'laundromat'], ['plumer for my old toilet', 'plumber for my old toilet']] as const) assert.equal(correctedSearch(typed), want, typed)
  for (const typed of ['church', 'bank', 'hotel', 'poke', 'mower', 'Brown', 'wigs', 'library', 'plumber', 'Masala', 'Garcia', 'hospice', ''])
    assert.equal(correctedSearch(typed), null, typed)
})

test('short words do not match the middle of other words', () => {
  const row = (id: string, name: string, description = '') => ({ id, name, description })
  const rows = [row('1', 'Tracy Airport Shuttle', 'Rides to Sacramento'), row('2', 'Willbanks & Wood'), row('3', 'King Pho'), row('4', 'Phone Daddy'), row('5', 'PetSmart'), row('6', 'Pizza Guys')]
  const ids = (query: string, checked: string[] = []) => withoutStrayLetters(rows, query, new Set(checked)).map(item => item.id)
  assert.deepEqual(ids('ramen'), [])
  assert.deepEqual(ids('bank'), [])
  assert.deepEqual(ids('pho'), ['3'])
  assert.deepEqual(ids('smart'), ['5'])
  assert.deepEqual(ids('piz'), ['6'])
  assert.deepEqual(ids('bank', ['1']), ['1'])
  assert.deepEqual(ids('airport shuttle'), rows.map(item => item.id))
  const homes = [row('a', 'Coldwell Banker'), row('b', 'Himalayan Kitchen', 'One of our restaurants'), row('c', 'Ant Control', 'Ants and kitchen pests')]
  assert.deepEqual(withoutStrayLetters([row('d', '209 Handyman', 'Odd jobs')], 'jobs', new Set()), [])
  assert.deepEqual(withoutStrayLetters(homes, 'bank', new Set()), [])
  assert.deepEqual(withoutStrayLetters(homes, 'ants in my kitchen', new Set()).map(item => item.id), ['c'])
  assert.equal(matchesNeed(row('7', 'Spacious Storage'), ['spa'], new Set()), false)
  assert.equal(matchesNeed(row('8', 'Glow Day Spa'), ['spa'], new Set()), true)
})

test('a need matches what a listing does, not a word it shares with another trade', () => {
  const fits = (query: string, name: string, description: string) => matchesNeed({ id: 'x', name, description }, wholeNeed(query)!.terms!, new Set())
  assert.equal(fits('lab test', 'Quest Diagnostics', 'Blood tests and other lab work.'), true)
  assert.equal(fits('car upholstery', 'Tracy Trim', 'Vehicle upholstery shop.'), true)
  assert.equal(fits('car upholstery', 'Example Carpet Care', 'Carpet, tile and upholstery cleaning.'), false)
  assert.equal(understandRequest('upholstery cleaning')?.label, 'Carpet & tile cleaning')
  assert.equal(fits('home inspector', 'Example Plumbing', 'Drain cleaning and sewer inspections.'), false)
  assert.equal(fits('jobs', '209 Handyman', 'Odd jobs and repairs.'), false)
  // The listed entertainer does magic, clowns and balloons, not face painting.
  assert.equal(fits('face painting', 'Example Shows', 'Magic shows, clown entertainment and balloon twisting.'), false)
  assert.equal(fits('car wrap', 'Example Pizza', 'Pizza, salads and wraps.'), false)
  assert.equal(fits('medicare', 'Example Agency', 'Auto, home and life insurance.'), false)
  assert.equal(fits('magician', 'Example Face Painting', 'Face painting and henna for parties.'), false)
  assert.ok(!wholeNeed('magician')!.tags!.includes('party entertainment'))
  assert.equal(fits('balloon artist', 'Example Shows', 'Magic shows, clown entertainment and balloon twisting.'), true)
  assert.equal(fits('magician', 'Magic Wand Cleaning', 'Carpet cleaning.'), false)
  assert.equal(fits('rehab', 'Example Physical Therapy', 'Sports rehab.'), false)
  assert.equal(fits('hotel', 'Example Travel', 'Books flights and hotels.'), false)
  assert.ok(wholeNeed('hotel')!.tags!.includes('hotel'))
  assert.ok(wholeNeed('welder')!.tags!.includes('welding'))
  assert.equal(fits('bank', 'Coldwell Banker', 'Homes for sale.'), false)
  assert.equal(fits('bank', 'Valley Credit Union', 'Accounts and loans.'), true)
})

test('barbers and haircut chains fall back to haircuts in the same city', () => {
  for (const text of ['barber', 'barbershop', 'barberia']) assert.equal(wholeNeed(wholeNeed(text)!.instead!)?.label, 'Haircuts', text)
  // A chain is looked up by name first, so it is not read by meaning alone.
  for (const text of ['supercuts', 'Great Clips']) assert.deepEqual([wholeNeed(text), understandRequest(text)?.label], [null, 'Haircuts'], text)
})

test('a hospital comes before urgent care for an emergency room search', () => {
  const need = wholeNeed('emergency room')!
  const row = (id: string, name: string, phone: string | null) => ({ id, name, category: 'Health & Wellness', city: 'Tracy', phone })
  const order = localOrder([row('1', 'Tracy Urgent Care', '2095550100'), row('2', 'Valley Community Hospital', null)], 'Tracy', '', new Date(), { terms: need.terms!, checked: new Set(['1']), lead: need.lead })
  assert.deepEqual(order.map(item => item.id), ['2', '1'])
})

test('searches that are not for a business go to the page that helps', () => {
  for (const [text, href] of [['free food', '/free-help?city=Tracy#food'], ['CalFresh', '/free-help?city=Tracy#monthly'], ['enroll my child in school', '/school-kids?city=Tracy#sign-up'],
    ['I lost my wallet', '/lost-items?city=Tracy'], ['found a dog', '/lost-and-found?city=Tracy'], ['pay my water bill', '/new-resident/tracy#city-help'], ['events this weekend', '/events?city=Tracy'],
    ['comida gratis', '/free-help?city=Tracy#food'], ['new to town', '/new-resident/tracy']] as const) assert.equal(searchHelp(text, 'Tracy')?.href, href, text)
  assert.equal(searchHelp('water bill manteca', 'Tracy')?.href, '/new-resident/manteca#city-help')
  assert.equal(searchHelp('free food', 'All Cities')?.href, '/free-help#food')
  // Lathrop has no list of city numbers, so nothing is promised.
  assert.equal(cityHelpLink('Lathrop'), null)
  assert.match(searchHelp('street light out', 'Lathrop')!.text, /do not list/)
  assert.equal(searchHelp('after school program', 'Tracy')?.withListings, true)
  for (const text of ['', 'plumber', 'dog groomer', 'lost car key', 'Library Cafe', 'trash can cleaning', 'jobs', 'police auction towing'])
    assert.equal(searchHelp(text, 'Tracy'), null, text)
})
