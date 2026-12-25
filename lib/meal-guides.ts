import { shareImage } from './share-image'
import type { SupabaseClient } from '@supabase/supabase-js'
import { latestCheck } from './business-discovery'
import { CITIES, RELAUNCH_CITY_NAMES, type CityConfig } from './cities'
import type { ListingCheck } from './listing-evidence'

// Whole words only, so "sub" never matches "suburb". They are read from a listing's name,
// description and checked tags.
const MEALS = {
  breakfast: { label: 'Breakfast', emoji: '🍳', mentions: 'breakfast, brunch, pancakes, bagels or donuts',
    words: 'breakfast|brunch|pancakes?|waffles?|omelett?es?|bagels?|french toast|benedict|crepes?|diner|donuts?|doughnuts?' },
  brunch: { label: 'Brunch', emoji: '🥞', mentions: 'brunch, breakfast, waffles, crepes or a cafe',
    words: 'brunch|breakfast|pancakes?|waffles?|omelett?es?|french toast|benedict|crepes?|diner|cafe|café' },
  lunch: { label: 'Lunch', emoji: '🥗', mentions: 'lunch, sandwiches, tacos, bowls, salads or noodles',
    words: 'lunch|sandwich(?:es)?|deli|wraps?|subs|burritos?|tacos?|bowls?|salads?|soups?|ramen|pho|noodles?|teriyaki|burgers?|banh mi' },
  dinner: { label: 'Dinner', emoji: '🌙', mentions: 'dinner, grills, steak, seafood, pasta, curry or sushi',
    words: 'dinner|steaks?|steakhouse|grill|seafood|sushi|italian|pasta|bistro|mediterranean|kabobs?|kebabs?|indian|thai|chinese|bbq|barbecue|curry|ramen|pho|mexican' },
  pizza: { label: 'Pizza', emoji: '🍕', mentions: 'pizza', words: 'pizzas?|pizzeria' },
  coffee: { label: 'Coffee & Boba', emoji: '☕', mentions: 'coffee, espresso, boba or a cafe',
    words: 'coffee|espresso|cafe|café|lattes?|boba|bubble tea|matcha' },
  'mexican-food': { label: 'Mexican Food', emoji: '🌮', mentions: 'Mexican food, tacos, burritos or a taqueria', words: 'mexican|taqueria|tacos?|burritos?|birria' },
  'indian-food': { label: 'Indian Food', emoji: '🍛', mentions: 'Indian or Punjabi food, curry, biryani or tandoori', words: 'indian|punjabi|tandoori|biryanis?|biryaniz|curry|dosas?' },
  'chinese-food': { label: 'Chinese Food', emoji: '🥡', mentions: 'Chinese food or dim sum', words: 'chinese|dim sum' },
  sushi: { label: 'Sushi & Japanese Food', emoji: '🍣', mentions: 'sushi, ramen or Japanese food', words: 'sushi|japanese|ramen|hibachi|teppanyaki' },
  'vietnamese-food': { label: 'Pho & Vietnamese Food', emoji: '🍜', mentions: 'pho, banh mi or Vietnamese food', words: 'vietnamese|pho|banh mi' },
  'thai-food': { label: 'Thai Food', emoji: '🍲', mentions: 'Thai food', words: 'thai' },
  'mediterranean-food': { label: 'Kabobs & Mediterranean Food', emoji: '🥙', mentions: 'kabobs, gyros or Mediterranean food', words: 'mediterranean|kabobs?|kebabs?|greek|gyros?|afghan' },
  'italian-food': { label: 'Italian Food', emoji: '🍝', mentions: 'Italian food or pasta', words: 'italian|pasta' },
  burgers: { label: 'Burgers', emoji: '🍔', mentions: 'burgers', words: 'burgers?|hamburgers?|cheeseburgers?' },
  'ice-cream': { label: 'Ice Cream & Frozen Yogurt', emoji: '🍦', mentions: 'ice cream, gelato or frozen yogurt', words: 'ice cream|gelato|frozen yogurt' },
} as const
export type Meal = keyof typeof MEALS

// These addresses are already known to Google, so they keep "best" in the address only.
export const BEST_GUIDES: Record<string, readonly [string, Meal]> = {
  'best-breakfast-tracy': ['Tracy', 'breakfast'], 'best-lunch-tracy': ['Tracy', 'lunch'], 'best-dinner-tracy': ['Tracy', 'dinner'],
  'best-pizza-tracy': ['Tracy', 'pizza'], 'best-coffee-tracy': ['Tracy', 'coffee'],
  'best-breakfast-manteca': ['Manteca', 'breakfast'], 'best-brunch-manteca': ['Manteca', 'brunch'], 'best-lunch-manteca': ['Manteca', 'lunch'],
  'best-dinner-manteca': ['Manteca', 'dinner'], 'best-pizza-manteca': ['Manteca', 'pizza'],
  'best-pizza-mountain-house': ['Mountain House', 'pizza'],
}

// Every other food page lives under its city, such as /tracy/mexican-food. Meals of the day are
// left out: outside the pages above they would repeat most of the restaurant list.
const CITY_FOODS = (Object.keys(MEALS) as Meal[]).filter(meal => !['breakfast', 'brunch', 'lunch', 'dinner'].includes(meal))
const GUIDES: Record<string, readonly [string, Meal]> = { ...BEST_GUIDES }
for (const city of CITIES.filter(item => RELAUNCH_CITY_NAMES.some(name => name === item.name))) {
  for (const meal of CITY_FOODS) {
    if (!Object.values(BEST_GUIDES).some(([name, taken]) => name === city.name && taken === meal)) GUIDES[`${city.slug}/${meal}`] = [city.name, meal]
  }
}

export const MIN_GUIDE_LISTINGS = 3

export const isMealGuide = (slug: string) => Object.prototype.hasOwnProperty.call(GUIDES, slug)
export function mealGuide(slug: string) {
  const [cityName, meal] = GUIDES[slug]
  const city: CityConfig = CITIES.find(item => item.name === cityName)!
  return { slug, path: `/${slug}`, city, meal, ...MEALS[meal], heading: `${MEALS[meal].label} in ${cityName}, CA` }
}
export type MealGuide = ReturnType<typeof mealGuide>
export const cityMealGuides = (cityName: string) => Object.keys(GUIDES).map(mealGuide).filter(guide => guide.city.name === cityName)

/** The guides of one city worth linking to: those with enough of these restaurants to compare. */
export function filledMealGuides(cityName: string, rows: Array<GuideRow & { city: string }>) {
  const local = rows.filter(row => row.city === cityName)
  return cityMealGuides(cityName).map(guide => ({ ...guide, count: local.filter(row => servesMeal(row, guide.meal)).length }))
    .filter(guide => guide.count >= MIN_GUIDE_LISTINGS)
}

type GuideRow = { name: string; description?: string | null; listing_checks?: unknown }
export function servesMeal(row: GuideRow, meal: Meal) {
  const check = latestCheck(row.listing_checks as ListingCheck | ListingCheck[] | null | undefined)
  const text = [row.name, row.description ?? '', ...(check?.service_tags ?? [])].join(' | ')
  return new RegExp(`(?<![\\p{L}])(?:${MEALS[meal].words})(?![\\p{L}])`, 'iu').test(text)
}

// `count` is null when the listings could not be read; that must not remove a page from Google.
export function mealGuideMetadata(slug: string, count: number | null, names: string[] = []) {
  const guide = mealGuide(slug)
  const many = count !== null && count >= MIN_GUIDE_LISTINGS
  const title = `${guide.heading}${many ? `: ${count} Local Places` : ''} | MoHoLocal`
  const description = many
    ? `${guide.label} in ${guide.city.name}: ${count} places, including ${names.slice(0, 2).join(' and ')}. See addresses, phone numbers, websites and listed hours.`
    : `Find ${guide.label.toLowerCase()} in ${guide.city.name}, CA. See addresses, phone numbers, websites and listed hours.`
  const url = `https://www.moholocal.com${guide.path}`
  return {
    title, description, alternates: { canonical: url },
    ...(count !== null && !many ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description, url, type: 'website' as const, siteName: 'MoHoLocal', images: [shareImage(guide.city.name)] },
  }
}

/** Every guide with enough listings, read live. Used by the sitemap and pages that link to guides. */
export async function loadMealGuides(db: SupabaseClient, cities: readonly string[] = RELAUNCH_CITY_NAMES) {
  const rows: Array<GuideRow & { city: string }> = []
  const pageSize = 500
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await db.from('businesses').select('name,description,city,listing_checks(checked_at,service_tags)')
      .eq('status', 'approved').eq('verified', true).eq('category', 'Restaurants').in('city', [...cities]).order('id').range(from, from + pageSize - 1)
    if (error) throw error
    rows.push(...(data ?? []))
    if ((data ?? []).length < pageSize) break
  }
  return cities.flatMap(city => filledMealGuides(city, rows))
}
