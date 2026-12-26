import OrderNote from '@/app/components/OrderNote'
import WeekendHours from '@/app/components/WeekendHours'
import { localOrder } from '@/lib/listing-order'
import { cache } from 'react'
import Link from 'next/link'
import BusinessCard from '@/app/components/BusinessCard'
import ChildcareGuidance from '@/app/components/ChildcareGuidance'
import { RELAUNCH_CITY_NAMES, type CityConfig } from '@/lib/cities'
import { serializeJsonLd } from '@/lib/json-ld'
import { CHECK_COLUMNS } from '@/lib/listing-evidence'
import { MIN_INDEXED_PROVIDERS, SERVICE_PAGES, inServiceFilter, loadServiceCounts, serviceCategories, serviceDirectoryHref, serviceHeading, serviceJobs, servicePagePath, serviceProviders, serviceTags, type ServiceChoice } from '@/lib/service-pages'
import { getSupabaseClient, PUBLIC_BUSINESS_COLUMNS, type Business } from '@/lib/supabase'

// Listings whose dated check names this city and service. Null means the read failed.
export const getServiceProviders = cache(async (city: string, service: ServiceChoice): Promise<Business[] | null> => {
  const { data, error } = await getSupabaseClient().from('businesses')
    .select(`${PUBLIC_BUSINESS_COLUMNS},listing_checks!inner(${CHECK_COLUMNS})`)
    .eq('status', 'approved').eq('verified', true).in('category', serviceCategories(service))
    .contains('listing_checks.service_areas', [city]).overlaps('listing_checks.service_tags', serviceTags(service))
    .order('name').order('id')
  return error ? null : localOrder((data ?? []) as unknown as Business[], city)
})

// Shown only when a city has few providers. These are in our other cities and do not say they serve this one.
async function getElsewhere(city: string, service: ServiceChoice): Promise<Business[]> {
  const { data } = await getSupabaseClient().from('businesses')
    .select(`${PUBLIC_BUSINESS_COLUMNS},listing_checks!inner(${CHECK_COLUMNS})`)
    .eq('status', 'approved').eq('verified', true).in('category', serviceCategories(service))
    .in('city', RELAUNCH_CITY_NAMES.filter(name => name !== city)).overlaps('listing_checks.service_tags', serviceTags(service))
    .order('id')
  return localOrder((data ?? []) as unknown as Business[], 'All Cities')
}

export default async function ServicePage({ city, service }: { city: CityConfig; service: ServiceChoice }) {
  const [providers, counts] = await Promise.all([
    getServiceProviders(city.name, service),
    loadServiceCounts(getSupabaseClient()).catch(() => null),
  ])
  const listed = new Set((providers ?? []).map(biz => biz.id))
  const others = providers && providers.length < MIN_INDEXED_PROVIDERS ? (await getElsewhere(city.name, service)).filter(biz => !listed.has(biz.id)).slice(0, 5) : []
  const label = serviceProviders(service)
  const jobs = serviceJobs(service)
  const path = servicePagePath(city.name, service.key)!
  const directory = serviceDirectoryHref(service, city.name)
  const suggest = `/suggest-business?${new URLSearchParams({ city: city.name })}`
  const inCity = (providers ?? []).filter(biz => biz.city === city.name)
  const nearby = (providers ?? []).filter(biz => biz.city !== city.name)
  // Newer needs are linked only once their page has enough to compare.
  const worthLinking = (cityName: string, item: ServiceChoice) => (counts?.get(servicePagePath(cityName, item.key)!) ?? 0) >= (inServiceFilter(item) ? 1 : MIN_INDEXED_PROVIDERS)
  const siblings = SERVICE_PAGES.filter(item => item.category === service.category && item.key !== service.key && worthLinking(city.name, item))
  const elsewhere = RELAUNCH_CITY_NAMES.filter(name => name !== city.name && worthLinking(name, service))
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.moholocal.com' },
    { '@type': 'ListItem', position: 2, name: city.name, item: `https://www.moholocal.com/${city.slug}` },
    { '@type': 'ListItem', position: 3, name: label },
  ] }
  return <div className="mx-auto max-w-5xl px-4 py-2 sm:px-6 sm:py-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
    <nav aria-label="Breadcrumb" className="mb-1 sm:mb-5 text-sm text-slate-600"><Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-4">Home</Link><span className="mx-2" aria-hidden="true">/</span><Link href={`/${city.slug}`} className="inline-flex min-h-11 items-center underline underline-offset-4">{city.name}</Link><span className="mx-2" aria-hidden="true">/</span>{service.label}</nav>
    <header className="rounded-3xl border border-[#e8e3d7] bg-[#f6f3eb] p-4 sm:p-10">
      <h1 className="text-2xl font-bold tracking-tight text-[#19352d] sm:text-4xl">{serviceHeading(service, city.name)}</h1>
      {jobs && <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-800 sm:mt-4">For things like {jobs}.</p>}
      {providers && providers.length > 0 && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700 sm:mt-4 sm:text-base">{providers.length === 1 ? 'One provider lists' : `${providers.length} providers list`} {city.name} in the area they serve{inCity.length > 0 ? `, including ${inCity.length} based in the city` : ''}. Each listing links to its official source and shows the date we checked it.</p>}
      <p className="mt-2 max-w-2xl text-sm text-slate-600">Confirm price, availability and any license your job needs with the provider.</p>
    </header>

    {!providers && <p role="status" className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">These listings could not load. <Link href={path} className="font-semibold underline">Try again</Link> or <Link href={directory} className="font-semibold underline">open the directory</Link>.</p>}
    {providers?.length === 0 && <p className="mt-6 rounded-2xl border border-dashed border-slate-300 p-6 text-slate-700">We have not checked a provider for this service in {city.name} yet. {others.length > 0 && 'The ones below are in nearby cities. '}<Link href={`/${city.slug}`} className="font-semibold underline">See other {city.name} services</Link> or <Link href={suggest} className="font-semibold underline">suggest a business</Link>.</p>}

    {providers && providers.length > 1 && <div className="mt-2"><OrderNote city={city.name} /></div>}
    <div className="mt-2 sm:mt-6"><ChildcareGuidance serviceKey={service.key} city={city.name} /></div>
    {[{ title: `Based in ${city.name}`, list: inCity }, { title: `Also serving ${city.name}`, list: nearby }].map(group => group.list.length > 0 && <section key={group.title} className="mt-4 sm:mt-8">
      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{group.title}</h2>
      <div className="mt-4 space-y-3">{group.list.map(biz => <BusinessCard key={biz.id} biz={biz} city={city.name} service={service.key} />)}</div>
    </section>)}

    {providers && <WeekendHours places={providers} city={city.name} service={service.key} />}

    {others.length > 0 && <section className="mt-6 sm:mt-8">
      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">In nearby cities</h2>
      <p className="mt-1 text-sm text-slate-600">These do not say they serve {city.name}. Visit them, or ask if they can come to you.</p>
      <div className="mt-4 space-y-3">{others.map(biz => <BusinessCard key={biz.id} biz={biz} city={city.name} service={service.key} />)}</div>
    </section>}

    {siblings.length > 0 && <section className="mt-10"><h2 className="text-xl font-bold text-slate-900">More help in {city.name}</h2>
      <div className="mt-4 flex flex-wrap gap-2">{siblings.map(item => <Link key={item.key} href={servicePagePath(city.name, item.key)!} className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 hover:border-[#19352d]">{item.label}</Link>)}</div></section>}
    {elsewhere.length > 0 && <section className="mt-8"><h2 className="text-xl font-bold text-slate-900">{service.label} in nearby cities</h2>
      <div className="mt-4 flex flex-wrap gap-2">{elsewhere.map(name => <Link key={name} href={servicePagePath(name, service.key)!} className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 hover:border-[#19352d]">{name}</Link>)}</div></section>}
    <p className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600">Know someone we are missing? <Link href={suggest} className="font-semibold underline">Suggest them</Link>, no sign-up needed. Offer this service in {city.name}? <Link href="/submit-business" className="font-semibold underline">Add your business free</Link>. To search or sort, <Link href={directory} className="font-semibold underline">open this list in the directory</Link>.</p>
  </div>
}
