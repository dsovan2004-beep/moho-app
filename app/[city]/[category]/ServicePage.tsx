import { cache } from 'react'
import Link from 'next/link'
import BusinessContactActions from '@/app/components/BusinessContactActions'
import BusinessLink from '@/app/components/BusinessLink'
import ChildcareGuidance from '@/app/components/ChildcareGuidance'
import ListingEvidence from '@/app/components/ListingEvidence'
import { RELAUNCH_CITY_NAMES, type CityConfig } from '@/lib/cities'
import { serializeJsonLd } from '@/lib/json-ld'
import { CHECK_COLUMNS } from '@/lib/listing-evidence'
import { loadServiceCounts, serviceHeading, servicePagePath, serviceProviders, type ServiceChoice } from '@/lib/service-pages'
import { SERVICE_CHOICES } from '@/lib/services'
import { getSupabaseClient, PUBLIC_BUSINESS_COLUMNS, type Business } from '@/lib/supabase'

// Same rules as the directory's service filter. Null means the read failed.
export const getServiceProviders = cache(async (city: string, tag: string, category: string): Promise<Business[] | null> => {
  const { data, error } = await getSupabaseClient().from('businesses')
    .select(`${PUBLIC_BUSINESS_COLUMNS},listing_checks!inner(${CHECK_COLUMNS})`)
    .eq('status', 'approved').eq('verified', true).eq('category', category)
    .contains('listing_checks.service_areas', [city]).contains('listing_checks.service_tags', [tag])
    .order('name').order('id')
  return error ? null : (data ?? []) as unknown as Business[]
})

function Provider({ biz, city, service }: { biz: Business; city: string; service: string }) {
  return <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5">
    <h3 className="text-lg font-bold"><BusinessLink id={biz.id} city={city} service={service} className="break-words text-[#19352d] underline underline-offset-4">{biz.name}</BusinessLink></h3>
    <p className="mt-1 text-sm text-slate-600">{biz.city === 'Service area only' ? 'Office location not listed' : `Based in ${biz.city}`}</p>
    {biz.description && <p className="mt-3 text-sm leading-relaxed text-slate-700">{biz.description}</p>}
    <ListingEvidence check={biz.listing_checks} compact />
    <BusinessContactActions businessId={biz.id} city={city} businessName={biz.name} phone={biz.phone} website={biz.website} />
  </article>
}

export default async function ServicePage({ city, service }: { city: CityConfig; service: ServiceChoice }) {
  const [providers, counts] = await Promise.all([
    getServiceProviders(city.name, service.tag, service.category),
    loadServiceCounts(getSupabaseClient()).catch(() => null),
  ])
  const label = serviceProviders(service)
  const path = servicePagePath(city.name, service.key)!
  const directory = `/directory?${new URLSearchParams({ city: city.name, category: service.category, service: service.key })}`
  const inCity = (providers ?? []).filter(biz => biz.city === city.name)
  const nearby = (providers ?? []).filter(biz => biz.city !== city.name)
  const siblings = SERVICE_CHOICES.filter(item => item.category === service.category && item.key !== service.key
    && (counts?.get(servicePagePath(city.name, item.key)!) ?? 0) > 0)
  const elsewhere = RELAUNCH_CITY_NAMES.filter(name => name !== city.name && (counts?.get(servicePagePath(name, service.key)!) ?? 0) > 0)
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.moholocal.com' },
    { '@type': 'ListItem', position: 2, name: city.name, item: `https://www.moholocal.com/${city.slug}` },
    { '@type': 'ListItem', position: 3, name: label },
  ] }
  return <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
    <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-600"><Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-4">Home</Link><span className="mx-2" aria-hidden="true">/</span><Link href={`/${city.slug}`} className="inline-flex min-h-11 items-center underline underline-offset-4">{city.name}</Link><span className="mx-2" aria-hidden="true">/</span>{service.label}</nav>
    <header className="rounded-3xl border border-[#e8e3d7] bg-[#f6f3eb] p-6 sm:p-10">
      <h1 className="text-3xl font-bold tracking-tight text-[#19352d] sm:text-4xl">{serviceHeading(service, city.name)}</h1>
      {providers && providers.length > 0 && <p className="mt-4 max-w-2xl leading-relaxed text-slate-700">{providers.length === 1 ? 'One provider lists' : `${providers.length} providers list`} {city.name} in the area they serve{inCity.length > 0 ? `, including ${inCity.length} based in the city` : ''}. Each listing links to its official source and shows the date we checked it.</p>}
      <p className="mt-3 max-w-2xl text-sm text-slate-600">This list is in A–Z order, not a ranking. Confirm price, availability and any license your job needs with the provider.</p>
    </header>

    {!providers && <p role="status" className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">These listings could not load. <Link href={path} className="font-semibold underline">Try again</Link> or <Link href={directory} className="font-semibold underline">open the directory</Link>.</p>}
    {providers?.length === 0 && <p className="mt-6 rounded-2xl border border-dashed border-slate-300 p-6 text-slate-700">We have not checked a provider for this service in {city.name} yet. <Link href={`/${city.slug}`} className="font-semibold underline">See other {city.name} services</Link> or <Link href="/submit-business" className="font-semibold underline">suggest a business</Link>.</p>}

    <div className="mt-6"><ChildcareGuidance serviceKey={service.key} city={city.name} /></div>
    {[{ title: `Based in ${city.name}`, list: inCity }, { title: `Also serving ${city.name}`, list: nearby }].map(group => group.list.length > 0 && <section key={group.title} className="mt-8">
      <h2 className="text-2xl font-bold text-slate-900">{group.title}</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">{group.list.map(biz => <Provider key={biz.id} biz={biz} city={city.name} service={service.key} />)}</div>
    </section>)}

    {siblings.length > 0 && <section className="mt-10"><h2 className="text-xl font-bold text-slate-900">More help in {city.name}</h2>
      <div className="mt-4 flex flex-wrap gap-2">{siblings.map(item => <Link key={item.key} href={servicePagePath(city.name, item.key)!} className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 hover:border-[#19352d]">{item.label}</Link>)}</div></section>}
    {elsewhere.length > 0 && <section className="mt-8"><h2 className="text-xl font-bold text-slate-900">{service.label} in nearby cities</h2>
      <div className="mt-4 flex flex-wrap gap-2">{elsewhere.map(name => <Link key={name} href={servicePagePath(name, service.key)!} className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 hover:border-[#19352d]">{name}</Link>)}</div></section>}
    <p className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600">Offer this service in {city.name}? <Link href="/submit-business" className="font-semibold underline">Add your business free</Link>. To search or sort, <Link href={directory} className="font-semibold underline">open this list in the directory</Link>.</p>
  </div>
}
