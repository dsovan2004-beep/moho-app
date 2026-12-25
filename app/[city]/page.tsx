import { shareImage } from '@/lib/share-image'
import { getSupabaseClient, PUBLIC_BUSINESS_COLUMNS, type Business } from '@/lib/supabase'
import { CITIES } from '@/lib/cities'
import { isLocalDiscoveryCity } from '@/lib/local-discovery'
import { CITY_HELP } from '@/lib/city-help'
import { itemPath } from '@/lib/lost-items'
import { freeHelpPath } from '@/lib/free-help'
import { schoolKidsPath } from '@/lib/school-kids'
import { SERVICE_CHOICES } from '@/lib/services'
import { MIN_INDEXED_PROVIDERS, SERVICE_PAGES, inServiceFilter, loadServiceCounts, servicePagePath } from '@/lib/service-pages'
import { loadMealGuides } from '@/lib/meal-guides'
import { CATEGORY_BY_SLUG } from '@/lib/category-pages'
import { CHECK_COLUMNS, type ListingCheck } from '@/lib/listing-evidence'
import LocalOpenings from '@/app/components/LocalOpenings'
import UpcomingEvents from '@/app/components/UpcomingEvents'
import BusinessContactActions from '@/app/components/BusinessContactActions'
import BusinessLink from '@/app/components/BusinessLink'
import ListingEvidence from '@/app/components/ListingEvidence'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const runtime = 'nodejs'
interface PageProps { params: Promise<{ city: string }> }
type CheckedBusiness = Business & { listing_checks: ListingCheck | ListingCheck[] | null }

export async function generateMetadata({ params }: PageProps) {
  const { city: slug } = await params
  const city = CITIES.find(c => c.slug === slug)
  if (!city) return { title: 'MoHoLocal' }
  const title = `${city.name}, CA Businesses, Services & Events | MoHoLocal`
  const description = `Find services for your home and businesses in ${city.name}, California. Compare dated information checks, service areas and contact details.`
  const url = `https://www.moholocal.com/${slug}`
  const image = shareImage(city.name)
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(!isLocalDiscoveryCity(city.name) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {title,description,url,type:'website',siteName:'MoHoLocal',locale:'en_US',images:[image]},
    twitter: {card:'summary_large_image',title,description,images:[image]},
  }
}

export default async function CityPage({ params }: PageProps) {
  const { city: slug } = await params
  const city = CITIES.find(c => c.slug === slug)
  if (!city) notFound()
  const db = getSupabaseClient()
  const [count, local, served, services, foods] = await Promise.all([
    db.from('businesses').select('id', { count: 'exact', head: true }).eq('city', city.name).eq('status', 'approved').eq('verified', true),
    db.from('businesses').select(`${PUBLIC_BUSINESS_COLUMNS},listing_checks(${CHECK_COLUMNS})`).eq('city', city.name).eq('status', 'approved').eq('verified', true).order('name').limit(6),
    db.from('businesses').select(`${PUBLIC_BUSINESS_COLUMNS},listing_checks!inner(${CHECK_COLUMNS})`).contains('listing_checks.service_areas', [city.name]).eq('category', 'Home Services').eq('status', 'approved').eq('verified', true).order('name').limit(12),
    loadServiceCounts(db, [city.name]).catch(() => null),
    loadMealGuides(db, [city.name]).catch(() => []),
  ])
  const everyday = SERVICE_PAGES.filter(item => !inServiceFilter(item)).map(item => ({ ...item, path: servicePagePath(city.name, item.key) ?? '' }))
    .filter(item => (services?.get(item.path) ?? 0) >= MIN_INDEXED_PROVIDERS)
  const checked = (served.data ?? []) as CheckedBusiness[]
  const directoryUrl = `/directory?city=${encodeURIComponent(city.name)}`
  const loadFailed = Boolean(count.error || local.error || served.error)
  return <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600 mb-6"><Link href="/" className="underline underline-offset-4">Home</Link><span className="mx-2" aria-hidden="true">/</span>{city.name}</nav>
    <header className="bg-[#f6f3eb] rounded-3xl p-6 sm:p-10 border border-[#e8e3d7]">
      <p className="text-sm font-semibold text-slate-600 mb-3">{city.county}, California</p>
      <h1 className="text-3xl sm:text-5xl font-bold text-[#19352d] tracking-tight">Find help in {city.name}.</h1>
      <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">Start with the job you need done. See who serves your city, what information we checked, and how to contact them.</p>
      <form action="/directory" className="mt-6 flex flex-col sm:flex-row gap-3 max-w-2xl">
        <input type="hidden" name="city" value={city.name} />
        <label htmlFor="city-search" className="sr-only">Search businesses in {city.name}</label>
        <input id="city-search" name="q" placeholder="Business name or service" className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:ring-2 focus:ring-[#19352d]" />
        <button className="rounded-xl bg-[#19352d] text-white px-6 py-3 font-semibold hover:bg-[#294b40]">Search {city.name}</button>
      </form>
      <p className="mt-4 text-sm text-slate-600">{count.error ? 'Listing count temporarily unavailable.' : `${count.count ?? 0} approved listings located in ${city.name}.`} Providers based elsewhere may also serve your city.</p>
    </header>

    {loadFailed && <p role="status" className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">Some listing information could not load. <Link href={`/${slug}`} className="underline font-semibold">Try this page again</Link> or <Link href={directoryUrl} className="underline font-semibold">open the directory</Link>.</p>}

    <div className="mt-8"><LocalOpenings city={city.name} /></div>

    <section id="services" className="mt-10 scroll-mt-20" aria-labelledby="service-heading">
      <h2 id="service-heading" className="text-2xl font-bold text-slate-900">What needs doing?</h2>
      <p className="mt-2 text-sm text-slate-600">These shortlists use website-checked service information. We are still building coverage.</p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">{SERVICE_CHOICES.map(service => {
        const providers = services?.get(servicePagePath(city.name, service.key) ?? '') ?? 0
        const href = servicePagePath(city.name, service.key) ?? `/directory?${new URLSearchParams({city:city.name,category:service.category,service:service.key})}`
        return services && !providers ? null : <Link key={service.key} href={href} className="min-w-0 break-words rounded-2xl border border-slate-200 bg-white p-3 text-sm sm:p-5 sm:text-base font-semibold text-[#19352d] hover:border-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]">{service.label}<span className="block mt-1 sm:mt-3 text-sm font-normal">{services ? `${providers} checked ${providers === 1 ? 'option' : 'options'}` : 'See checked options'}<span aria-hidden="true" className="hidden sm:inline"> →</span></span></Link>
      })}</div>
      {everyday.length > 0 && <>
        <h3 className="mt-8 text-lg font-bold text-slate-900">More everyday needs</h3>
        <div className="mt-3 flex flex-wrap gap-2">{everyday.map(item => <Link key={item.key} href={item.path} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#19352d] hover:border-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]">{item.label}<span className="font-normal text-slate-600">({services!.get(item.path)})</span></Link>)}</div>
      </>}
      {foods.length > 0 && <>
        <h3 className="mt-8 text-lg font-bold text-slate-900">Places to eat</h3>
        <div className="mt-3 flex flex-wrap gap-2">{foods.map(item => <Link key={item.path} href={item.path} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#19352d] hover:border-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]"><span aria-hidden="true">{item.emoji}</span>{item.label}<span className="font-normal text-slate-600">({item.count})</span></Link>)}</div>
      </>}
    </section>

    <UpcomingEvents city={city.name} />

    <section className="mt-10" aria-labelledby="checked-heading">
      <h2 id="checked-heading" className="text-2xl font-bold text-slate-900">Website-checked providers serving {city.name}</h2>
      <p className="mt-2 text-sm text-slate-600">An information check confirms the fields described below. Confirm pricing, availability and suitability directly with each provider.</p>
      {checked.length ? <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">{checked.map(biz => <article key={biz.id} className="rounded-2xl border border-slate-200 bg-white p-5 min-w-0">
        <h3 className="font-bold text-lg"><BusinessLink id={biz.id} city={city.name} className="text-[#19352d] underline underline-offset-4 break-words">{biz.name}</BusinessLink></h3>
        <p className="mt-2 text-sm text-slate-600">{biz.city === 'Service area only' ? 'Office location not listed' : `Based in ${biz.city}`} </p>
        <BusinessContactActions businessId={biz.id} city={city.name} businessName={biz.name} phone={biz.phone} website={biz.website} compact />
        <ListingEvidence check={biz.listing_checks} basedIn={biz.city} compact />
      </article>)}</div> : <div className="mt-5 border border-dashed border-slate-300 rounded-2xl p-6 text-slate-700">{served.error ? 'Checked providers could not load right now.' : 'No website-checked providers are ready for this city yet.'} <Link href={directoryUrl} className="underline font-semibold">Browse existing listings</Link> and check details directly.</div>}
    </section>

    {CITY_HELP[slug] && <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6" aria-labelledby="city-help-heading">
      <h2 id="city-help-heading" className="text-xl font-bold text-[#19352d]">Need the city instead?</h2>
      <p className="mt-2 text-slate-700 text-sm">Pay a water bill, report a problem, book a park or find who to call.</p>
      <Link href={`/new-resident/${slug}#city-help`} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">City services and who to call →</Link>
    </section>}

    {isLocalDiscoveryCity(city.name) && <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6" aria-labelledby="school-kids-heading">
      <h2 id="school-kids-heading" className="text-xl font-bold text-[#19352d]">Have kids?</h2>
      <p className="mt-2 text-slate-700 text-sm">Sign up for school, find a ride there, and see child care and kids’ sports in or near {city.name}.</p>
      <Link href={schoolKidsPath(city.name)} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">School and kids in {city.name} →</Link>
    </section>}

    {isLocalDiscoveryCity(city.name) && <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6" aria-labelledby="free-help-heading">
      <h2 id="free-help-heading" className="text-xl font-bold text-[#19352d]">Money tight right now?</h2>
      <p className="mt-2 text-slate-700 text-sm">See where to get free food, clothes and school help in or near {city.name}, and what to bring.</p>
      <Link href={freeHelpPath(city.name)} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">Free help near {city.name} →</Link>
    </section>}

    <section className="mt-10 rounded-2xl bg-[#f6f3eb] border border-[#e8e3d7] p-6" aria-labelledby="pet-heading">
      <h2 id="pet-heading" className="text-xl font-bold text-[#19352d]">Lost or found a pet?</h2>
      <p className="mt-2 text-slate-700 text-sm">Browse dated reports for {city.name}, or submit a report for moderation. A past report does not confirm a pet is still missing.</p>
      <div className="flex flex-wrap gap-4 mt-4 text-sm font-semibold"><Link href={`/lost-and-found?city=${encodeURIComponent(city.name)}`} className="underline underline-offset-4">View local pet reports →</Link><Link href={`/submit?submission_type=lost_pet&city=${encodeURIComponent(city.name)}`} className="underline underline-offset-4">Report a lost or found pet →</Link></div>
    </section>

    {isLocalDiscoveryCity(city.name) && <section className="mt-10 rounded-2xl bg-[#f6f3eb] border border-[#e8e3d7] p-6" aria-labelledby="item-heading">
      <h2 id="item-heading" className="text-xl font-bold text-[#19352d]">Lost or found an item?</h2>
      <p className="mt-2 text-slate-700 text-sm">Wallets, phones, keys, and packages left at the wrong house in {city.name}. Neighbors message you privately.</p>
      <Link href={itemPath(city.name)} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">Lost and found items in {city.name} →</Link>
    </section>}

    <section className="mt-10" aria-labelledby="browse-heading">
      <h2 id="browse-heading" className="text-2xl font-bold text-slate-900">Browse the wider directory</h2>
      <p className="mt-2 text-sm text-slate-600">Older approved listings may still need a fresh information check.</p>
      <div className="flex flex-wrap gap-2 mt-4">{Object.entries(CATEGORY_BY_SLUG).map(([categorySlug, category]) => <Link key={categorySlug} href={`/${slug}/${categorySlug}`} className="rounded-full px-4 py-2 border border-slate-300 bg-white text-sm text-slate-700 hover:border-[#19352d]">{category}</Link>)}</div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5">{((local.data ?? []) as CheckedBusiness[]).map(biz => <article key={biz.id} className="p-5 border border-slate-200 rounded-xl bg-white min-w-0"><h3 className="font-semibold break-words"><BusinessLink id={biz.id} city={city.name} className="underline underline-offset-4">{biz.name}</BusinessLink></h3><p className="text-sm text-slate-600 mt-2">{biz.category} · {biz.city}</p><ListingEvidence check={biz.listing_checks} basedIn={biz.city} compact /></article>)}</div>
      <Link href={directoryUrl} className="inline-block mt-5 font-semibold text-[#19352d] underline underline-offset-4">Browse all {city.name} listings →</Link>
    </section>
    <footer className="mt-10 pt-6 border-t border-slate-200 text-sm text-slate-600"><Link href={`/suggest-business?${new URLSearchParams({ city: city.name })}`} className="underline">Suggest a missing business</Link><span className="mx-3">·</span><Link href="/discover" className="underline">Explore nearby cities</Link></footer>
  </div>
}
