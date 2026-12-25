import { cache } from 'react'
import Link from 'next/link'
import BusinessCard from '@/app/components/BusinessCard'
import OrderNote from '@/app/components/OrderNote'
import WeekendHours from '@/app/components/WeekendHours'
import { serializeJsonLd } from '@/lib/json-ld'
import { CHECK_COLUMNS } from '@/lib/listing-evidence'
import { localOrder } from '@/lib/listing-order'
import { filledMealGuides, mealGuide, mealGuideMetadata, servesMeal } from '@/lib/meal-guides'
import { getSupabaseClient, PUBLIC_BUSINESS_COLUMNS, type Business } from '@/lib/supabase'

// Null means the read failed.
const getRestaurants = cache(async (city: string): Promise<Business[] | null> => {
  const { data, error } = await getSupabaseClient().from('businesses')
    .select(`${PUBLIC_BUSINESS_COLUMNS},listing_checks(${CHECK_COLUMNS})`)
    .eq('status', 'approved').eq('verified', true).eq('category', 'Restaurants').eq('city', city)
    .order('name').order('id')
  return error ? null : localOrder((data ?? []) as unknown as Business[], city)
})
async function getPlaces(slug: string) {
  const { city, meal } = mealGuide(slug)
  return (await getRestaurants(city.name))?.filter(biz => servesMeal(biz, meal)) ?? null
}

export async function mealGuidePageMetadata(slug: string) {
  const places = await getPlaces(slug)
  return mealGuideMetadata(slug, places?.length ?? null, places?.map(biz => biz.name))
}

export default async function MealGuide({ slug }: { slug: string }) {
  const guide = mealGuide(slug)
  const { city } = guide
  const [places, all] = await Promise.all([getPlaces(slug), getRestaurants(city.name)])
  const restaurants = `/${city.slug}/restaurants`
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.moholocal.com' },
    { '@type': 'ListItem', position: 2, name: city.name, item: `https://www.moholocal.com/${city.slug}` },
    { '@type': 'ListItem', position: 3, name: 'Restaurants', item: `https://www.moholocal.com${restaurants}` },
    { '@type': 'ListItem', position: 4, name: guide.label },
  ] }
  const crumb = 'inline-flex min-h-11 items-center underline underline-offset-4'
  return <div className="mx-auto max-w-5xl px-4 py-2 sm:px-6 sm:py-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
    <nav aria-label="Breadcrumb" className="mb-1 text-sm text-slate-600 sm:mb-5"><Link href="/" className={crumb}>Home</Link><span className="mx-2" aria-hidden="true">/</span><Link href={`/${city.slug}`} className={crumb}>{city.name}</Link><span className="mx-2" aria-hidden="true">/</span><Link href={restaurants} className={crumb}>Restaurants</Link><span className="mx-2" aria-hidden="true">/</span>{guide.label}</nav>
    <header className="rounded-3xl border border-[#e8e3d7] bg-[#f6f3eb] p-4 sm:p-10">
      <h1 className="text-2xl font-bold tracking-tight text-[#19352d] sm:text-4xl"><span aria-hidden="true">{guide.emoji} </span>{guide.heading}</h1>
      {places && places.length > 0 && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700 sm:mt-4 sm:text-base">{places.length === 1 ? 'One place' : `${places.length} places`} in {city.name} whose listing mentions {guide.mentions}.</p>}
      <p className="mt-2 max-w-2xl text-sm text-slate-600">This isn&apos;t a ranking, and we haven&apos;t rated them. Menus and hours change, so call or check the website before you go.</p>
    </header>

    {!places && <p role="status" className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">These listings could not load. <Link href={guide.path} className="font-semibold underline">Try again</Link> or <Link href={restaurants} className="font-semibold underline">see all {city.name} restaurants</Link>.</p>}
    {places?.length === 0 && <p className="mt-6 rounded-2xl border border-dashed border-slate-300 p-6 text-slate-700">No listing mentions this yet. <Link href={restaurants} className="font-semibold underline">See all {city.name} restaurants</Link>.</p>}
    {places && places.length > 1 && <div className="mt-2"><OrderNote city={city.name} /></div>}
    {places && places.length > 0 && <div className="mt-2 space-y-3 sm:mt-4">{places.map(biz => <BusinessCard key={biz.id} biz={biz} city={city.name} />)}</div>}

    {places && <WeekendHours places={places} city={city.name} times={['Saturday', 'Sunday', 'late']} />}

    <section className="mt-10"><h2 className="text-xl font-bold text-slate-900">More places to eat in {city.name}</h2>
      <div className="mt-4 flex flex-wrap gap-2">{[{ path: restaurants, label: 'All restaurants', emoji: '🍽️' }, ...filledMealGuides(city.name, all ?? []).filter(item => item.slug !== slug)].map(item => <Link key={item.path} href={item.path} className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 hover:border-[#19352d]"><span aria-hidden="true">{item.emoji}&nbsp;</span>{item.label}</Link>)}</div></section>
    <p className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600">Own a place in {city.name}? <Link href="/submit-business" className="font-semibold underline">Add your business free</Link>.</p>
  </div>
}
