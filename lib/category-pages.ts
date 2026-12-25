import { shareImage } from './share-image'
import { CITIES, RELAUNCH_CITY_NAMES } from './cities'

// One address per city and category. Older spellings redirect to it, so the same
// list is not offered to search engines several times.
export const CATEGORY_BY_SLUG: Record<string, string> = {
  restaurants: 'Restaurants',
  'health-wellness': 'Health & Wellness',
  'beauty-spa': 'Beauty & Spa',
  retail: 'Retail',
  education: 'Education',
  automotive: 'Automotive',
  'home-services': 'Home Services',
  'real-estate': 'Real Estate',
  'pet-services': 'Pet Services',
}

const ALIASES: Record<string, string> = {
  'health-and-wellness': 'health-wellness',
  'beauty-and-spa': 'beauty-spa', salons: 'beauty-spa',
  shopping: 'retail',
  tutoring: 'education', childcare: 'education', daycares: 'daycare',
  'auto-services': 'automotive', auto: 'automotive',
  plumbers: 'plumbing', contractors: 'home-services',
  housing: 'real-estate', vets: 'pet-services',
}

const own = (map: Record<string, string>, key: string) => Object.prototype.hasOwnProperty.call(map, key) ? map[key] : null
export const categoryFromSlug = (slug: string) => own(CATEGORY_BY_SLUG, slug)

export function categoryPagePath(cityName: string, category: string): string | null {
  const city = CITIES.find(item => item.name === cityName && RELAUNCH_CITY_NAMES.some(name => name === cityName))
  const slug = Object.keys(CATEGORY_BY_SLUG).find(key => CATEGORY_BY_SLUG[key] === category)
  return city && slug ? `/${city.slug}/${slug}` : null
}

// Service pages exist only for the four current cities; elsewhere keep the category.
export function categoryRedirect(slug: string, localCity: boolean): string | null {
  const target = own(ALIASES, slug)
  if (!target || localCity || categoryFromSlug(target)) return target
  return target === 'daycare' ? 'education' : 'home-services'
}

const NOUNS: Record<string, string> = {
  Retail: 'Stores & Shopping', Education: 'Schools, Tutoring & Child Care', Automotive: 'Auto Repair & Car Services',
}

export function categoryMetadata(city: string, citySlug: string, category: string, slug: string, names: string[] | null) {
  const heading = NOUNS[category] ?? category
  const count = names?.length ?? 0
  const title = `${heading} in ${city}, CA${count >= 3 ? `: ${count} Local Listings` : ''} | MoHoLocal`
  const description = count >= 3
    ? `See ${count} listings for ${city}, from ${names![0]} to ${names![count - 1]}. Addresses, phone numbers and websites in one A–Z list.`
    : `Browse ${category.toLowerCase()} listings for ${city}, CA. Compare contact details and dated information checks. Confirm services directly.`
  const url = `https://www.moholocal.com/${citySlug}/${slug}`
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, siteName: 'MoHoLocal', images: [shareImage(city)] } }
}
