import { shareImage } from '@/lib/share-image'
import { getSupabaseClient } from '@/lib/supabase'
import { CITIES } from '@/lib/cities'
import { isLocalDiscoveryCity } from '@/lib/local-discovery'
import { MIN_INDEXED_PROVIDERS, SERVICE_PAGES, inServiceFilter, loadServiceCounts, serviceDirectoryHref, servicePagePath, type ServiceChoice } from '@/lib/service-pages'
import { EVERYDAY_NEEDS, groupServices } from '@/lib/service-groups'
import { loadMealGuides } from '@/lib/meal-guides'
import { CATEGORY_BY_SLUG } from '@/lib/category-pages'
import EverydayLinks from '@/app/components/EverydayLinks'
import LocalOpenings from '@/app/components/LocalOpenings'
import UpcomingEvents from '@/app/components/UpcomingEvents'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const runtime = 'nodejs'
interface PageProps { params: Promise<{ city: string }> }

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
  const [count, services, foods] = await Promise.all([
    db.from('businesses').select('id', { count: 'exact', head: true }).eq('city', city.name).eq('status', 'approved').eq('verified', true),
    loadServiceCounts(db, [city.name]).catch(() => null),
    loadMealGuides(db, [city.name]).catch(() => []),
  ])
  const providers = (item: ServiceChoice) => services?.get(servicePagePath(city.name, item.key) ?? '') ?? 0
  // When the counts cannot load, the checked services still link to their own pages.
  const offered = SERVICE_PAGES.filter(item => services ? providers(item) >= (inServiceFilter(item) ? 1 : MIN_INDEXED_PROVIDERS) : inServiceFilter(item))
  const popular = EVERYDAY_NEEDS.flatMap(key => offered.find(item => item.key === key) ?? [])
  const serviceHref = (item: ServiceChoice) => servicePagePath(city.name, item.key) ?? serviceDirectoryHref(item, city.name)
  const directoryUrl = `/directory?city=${encodeURIComponent(city.name)}`
  const loadFailed = Boolean(count.error || !services)
  return <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600 mb-6"><Link href="/" className="underline underline-offset-4">Home</Link><span className="mx-2" aria-hidden="true">/</span>{city.name}</nav>
    <header className="bg-[#f6f3eb] rounded-3xl p-6 sm:p-10 border border-[#e8e3d7]">
      <p className="text-sm font-semibold text-slate-600 mb-3">{city.county}, California</p>
      <h1 className="text-3xl sm:text-5xl font-bold text-[#19352d] tracking-tight">Find help in {city.name}.</h1>
      <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">Search, or pick the job you need done below. You will see who serves {city.name} and how to contact them.</p>
      <form action="/directory" className="mt-6 flex flex-col sm:flex-row gap-3 max-w-2xl">
        <input type="hidden" name="city" value={city.name} />
        <label htmlFor="city-search" className="sr-only">Search businesses in {city.name}</label>
        <input id="city-search" name="q" placeholder="Business name or service" className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:ring-2 focus:ring-[#19352d]" />
        <button className="rounded-xl bg-[#19352d] text-white px-6 py-3 font-semibold hover:bg-[#294b40]">Search {city.name}</button>
      </form>
      <p className="mt-4 text-sm text-slate-600">{count.error ? 'Listing count temporarily unavailable.' : `${count.count ?? 0} businesses in ${city.name}, plus others nearby that serve it.`}</p>
    </header>

    {loadFailed && <p role="status" className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">Some listing information could not load. <Link href={`/${slug}`} className="underline font-semibold">Try this page again</Link> or <Link href={directoryUrl} className="underline font-semibold">open the directory</Link>.</p>}

    <section id="services" className="mt-10 scroll-mt-20" aria-labelledby="service-heading">
      <h2 id="service-heading" className="text-2xl font-bold text-slate-900">What needs doing?</h2>
      {offered.length > 0 && <>
      <p className="mt-2 text-sm text-slate-600">Numbers show how many businesses we have checked for each job.</p>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mt-5">{popular.map(service => <Link key={service.key} href={serviceHref(service)} className="min-w-0 break-words rounded-2xl border border-slate-200 bg-white p-3 text-sm sm:p-5 sm:text-base font-semibold text-[#19352d] hover:border-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]">{service.label}{services && <span className="block mt-1 text-sm font-normal text-slate-600">{providers(service)} {providers(service) === 1 ? 'business' : 'businesses'}</span>}</Link>)}</div>
      <h3 className="mt-8 text-lg font-bold text-slate-900">All services</h3>
      <div className="mt-3 grid items-start gap-2 lg:grid-cols-2">{groupServices(offered).map(group => <details key={group.category} className="group min-w-0 rounded-xl border border-slate-200 bg-white px-4">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-2 [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#19352d]">
          <span className="min-w-0"><span className="block font-bold text-[#19352d]">{group.label}</span>{group.description && <span className="block text-xs text-slate-600">{group.description}</span>}</span>
          <span aria-hidden="true" className="font-semibold text-[#19352d]"><span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span></span>
        </summary>
        <div className="flex flex-wrap gap-2 border-t border-slate-100 py-3">{group.items.map(item => <Link key={item.key} href={serviceHref(item)} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#19352d] hover:border-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]">{item.label}{services && <span className="font-normal text-slate-600">({providers(item)})</span>}</Link>)}</div>
      </details>)}</div>
      </>}
      {foods.length > 0 && <>
        <h3 className="mt-8 text-lg font-bold text-slate-900">Places to eat</h3>
        <div className="mt-3 flex flex-wrap gap-2">{foods.map(item => <Link key={item.path} href={item.path} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#19352d] hover:border-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]"><span aria-hidden="true">{item.emoji}</span>{item.label}<span className="font-normal text-slate-600">({item.count})</span></Link>)}</div>
      </>}
    </section>

    <UpcomingEvents city={city.name} />

    <div className="mt-10"><LocalOpenings city={city.name} /></div>

    {isLocalDiscoveryCity(city.name) && <div className="mt-10"><EverydayLinks city={city.name} /></div>}

    <section className="mt-10" aria-labelledby="browse-heading">
      <h2 id="browse-heading" className="text-2xl font-bold text-slate-900">Browse by category</h2>
      <div className="flex flex-wrap gap-2 mt-4">{Object.entries(CATEGORY_BY_SLUG).map(([categorySlug, category]) => <Link key={categorySlug} href={`/${slug}/${categorySlug}`} className="rounded-full px-4 py-2 border border-slate-300 bg-white text-sm text-slate-700 hover:border-[#19352d]">{category}</Link>)}</div>
      <Link href={directoryUrl} className="inline-block mt-5 font-semibold text-[#19352d] underline underline-offset-4">Browse all {city.name} listings →</Link>
    </section>
    <footer className="mt-10 pt-6 border-t border-slate-200 text-sm text-slate-600"><Link href={`/suggest-business?${new URLSearchParams({ city: city.name })}`} className="underline">Suggest a missing business</Link><span className="mx-3">·</span><Link href="/discover" className="underline">Explore nearby cities</Link></footer>
  </div>
}
