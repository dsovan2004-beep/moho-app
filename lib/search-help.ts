import { CITIES, RELAUNCH_CITY_NAMES } from './cities'
import { splitCity, wholeText } from './local-request'
import { cityHelpLink } from './navigation'

// Some searches are not for a business: a water bill, a lost wallet, free food. They get the page
// that answers them. `withListings` keeps the business results too, when both can help.
export type SearchHelp = { title: string; text: string; href: string; action: string; withListings?: boolean }
type Rule = { words?: readonly string[]; pattern?: RegExp; withListings?: boolean; link: (city: string | null) => Omit<SearchHelp, 'withListings'> }

const at = (path: string, city: string | null, part = '') => `${path}${city ? `?${new URLSearchParams({ city })}` : ''}${part}`
const near = (city: string | null) => city ? ` near ${city}` : ''

function cityOffice(title: string, text: string, lathropGuide = false) {
  return (city: string | null) => {
    const link = city ? cityHelpLink(city) : null
    const slug = CITIES.find(item => item.name === city)?.slug
    if (link) return { title, text, href: link.href, action: `See who to call in ${city}` }
    if (city && slug) return { title, action: `Open the ${city} guide`, href: `/new-resident/${slug}`,
      text: lathropGuide ? `Our ${city} guide links the right city page.` : `We do not list ${city}’s city phone numbers yet. Our guide links its official website.` }
    return { title, text, href: '/new-resident', action: 'Choose your city' }
  }
}

const RULES: readonly Rule[] = [
  { words: ['calfresh', 'cal fresh', 'food stamps', 'ebt', 'wic', 'snap benefits', 'estampillas', 'estampillas de comida'],
    link: city => ({ title: 'Help paying for food', text: 'What CalFresh and WIC are, who can ask, and where to apply.', href: at('/free-help', city, '#monthly'), action: 'See how to apply' }) },
  { words: ['free food', 'food bank', 'food pantry', 'food pantries', 'food banks', 'free groceries', 'free meals', 'food help', 'soup kitchen', 'comida gratis', 'despensa', 'banco de comida', 'banco de alimentos'],
    link: city => ({ title: `Free food${near(city)}`, text: 'Places with free groceries and meals: who can go, when, and what to bring.', href: at('/free-help', city, '#food'), action: 'See free food' }) },
  { words: ['free clothes', 'free clothing', 'ropa gratis'],
    link: city => ({ title: `Free clothes${near(city)}`, text: 'Who gives clothes, when they are open, and what to bring.', href: at('/free-help', city, '#clothes'), action: 'See free clothes' }) },
  { words: ['free school supplies', 'school supplies', 'school lunch', 'free lunch', 'free backpacks'],
    link: city => ({ title: 'School meals and supplies', text: 'Free school meals, backpacks and supplies.', href: at('/free-help', city, '#school'), action: 'See school help' }) },
  { words: ['school sign up', 'school signup', 'school registration', 'school enrollment', 'kindergarten', 'kindergarten registration', 'transitional kindergarten', 'tk registration', 'sign up for school', 'inscripcion escolar', 'inscripciones escolares', 'public school', 'school district'],
    pattern: /^(enroll|register|sign up|signing up) (my )?(child|children|kid|kids|son|daughter|student)?( ?(in|for|at|to) )?(a )?(new )?school$/,
    link: city => ({ title: 'Sign up for school', text: 'When sign-up opens, how to do it, and which papers to bring.', href: at('/school-kids', city, '#sign-up'), action: 'See school sign-up' }) },
  { words: ['school bus', 'school bus pass', 'bus pass', 'ride to school', 'school transportation', 'autobus escolar'],
    link: city => ({ title: 'Getting to school', text: 'School and city buses: who can ride, what it costs, and how to sign up.', href: at('/school-kids', city, '#rides'), action: 'See school buses' }) },
  { words: ['after school', 'after school program', 'after school care', 'after school programs', 'help paying for child care', 'child care help'], withListings: true,
    link: city => ({ title: 'Child care and after school', text: 'Programs run by schools and cities, and help paying for care.', href: at('/school-kids', city, '#child-care'), action: 'See programs' }) },
  { words: ['kids sports', 'youth sports', 'soccer', 'little league', 'youth soccer', 'kids soccer', 'youth basketball', 'youth football', 'summer camp', 'summer camps', 'kids camp'], withListings: true,
    link: city => ({ title: 'Sports and camps for kids', text: 'Local leagues, city sports and city camps, with sign-up links.', href: at('/school-kids', city, '#sports'), action: 'See sports and camps' }) },
  { words: ['lost dog', 'lost cat', 'lost pet', 'missing dog', 'missing cat', 'missing pet', 'found dog', 'found cat', 'found a dog', 'found a cat', 'found pet', 'stray dog', 'stray cat', 'lost and found pets', 'perro perdido', 'gato perdido'],
    pattern: /^((i|we) )?(have |just )?(lost|missing|found) (my |our |a |the )?(\w+ )?(dog|cat|puppy|kitten|pet)$|^(my|our) (dog|cat|puppy|kitten|pet) (is |got |has )?(lost|missing|gone|ran away)$|^perdi (a )?mi (perro|perrito|gato)$/,
    link: city => ({ title: 'Lost and found pets', text: 'See pets neighbors reported, or post yours. Check the animal shelter too.', href: at('/lost-and-found', city), action: 'Open lost and found pets' }) },
  { words: ['lost and found', 'missing package', 'wrong package', 'misdelivered package', 'lost package', 'lost wallet', 'lost keys', 'lost phone', 'found phone', 'found wallet', 'found keys'],
    pattern: /^((i|we) )?(have |just )?(lost|missing|found) (my |our |a |an |the |someone s |some )?(?!car )(\w+ )?(wallet|purse|keys?|phone|id|card|backpack|bag|ring|glasses|airpods|package|jacket|passport|licen[sc]e|cartera)$|^perdi mi (cartera|telefono|bolsa)$|^perdi mis llaves$/,
    link: city => ({ title: 'Lost and found items', text: 'See what neighbors lost or found, or post yours.', href: at('/lost-items', city), action: 'Open lost and found items' }) },
  { words: ['water bill', 'pay water bill', 'pay my water bill', 'utility bill', 'pay utility bill', 'sewer bill', 'start water service', 'recibo de agua'],
    link: cityOffice('Your water bill', 'Where to pay it and who to call with a question.', true) },
  { words: ['trash pickup', 'garbage pickup', 'garbage', 'trash', 'trash day', 'garbage day', 'recycling', 'missed trash pickup', 'bulky item pickup', 'bulk pickup', 'bulky pickup', 'basura', 'recoleccion de basura'],
    link: cityOffice('Trash and recycling', 'Pickup days, bulky items and who to call when a can is missed.', true) },
  { words: ['animal control', 'animal shelter', 'animal services'], withListings: true,
    link: cityOffice('Animal control', 'Who to call about a loose, hurt or dead animal.') },
  { words: ['power outage', 'power is out', 'power out', 'no power', 'no electricity', 'electricity out', 'lights are out'],
    link: cityOffice('Power outage', 'Who runs the power, and who to call. If a power line is down, stay away and call 911.') },
  { words: ['street light out', 'street light', 'streetlight', 'streetlight out', 'traffic light out', 'pothole', 'potholes', 'report a problem', 'graffiti', 'code enforcement', 'abandoned car', 'city hall', 'town hall', 'permit', 'building permit', 'business license', 'barking dog', 'noise complaint', 'illegal dumping'],
    link: cityOffice('Ask or tell the city', 'Who to call, and how to report a street or neighborhood problem.') },
  { words: ['police', 'police department', 'police non emergency', 'non emergency police', 'non emergency number', 'sheriff', 'policia'],
    link: cityOffice('Police, not an emergency', 'If someone is in danger, call 911. For anything else, use the non-emergency number.') },
  { words: ['library', 'public library', 'biblioteca', 'park rental', 'rent a park', 'picnic area', 'senior center'],
    link: cityOffice('Libraries, parks and centers', 'Hours, bookings and official city pages.') },
  { words: ['events', 'event', 'events this weekend', 'events today', 'events near me', 'local events', 'this weekend', 'things to do', 'things to do this weekend', 'things to do today', 'what to do this weekend', 'whats happening', 'what s happening', 'farmers market', 'parade', 'eventos', 'que hacer este fin de semana'],
    link: city => ({ title: `Things to do${near(city)}`, text: 'Upcoming local events, with dates and sources.', href: at('/events', city), action: 'See events' }) },
  { words: ['new to town', 'just moved', 'just moved here', 'new resident', 'moving here', 'new to the area', 'new here', 'dmv change of address'],
    link: city => ({ title: city ? `New to ${city}?` : 'New here?', text: 'Utilities, schools and first steps after a move.', href: city ? `/new-resident/${CITIES.find(item => item.name === city)!.slug}` : '/new-resident', action: 'Open the new resident guide' }) },
]

export function searchHelp(query: string, chosenCity: string): SearchHelp | null {
  if (!query.trim()) return null
  const typed = splitCity(query).city ?? chosenCity
  const city = RELAUNCH_CITY_NAMES.some(name => name === typed) ? typed : null
  for (const text of wholeText(query)) {
    if (!text) continue
    const rule = RULES.find(item => item.words?.includes(text) || item.pattern?.test(text))
    if (rule) return { ...rule.link(city), ...(rule.withListings ? { withListings: true } : {}) }
  }
  return null
}
