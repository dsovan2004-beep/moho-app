import { shareImage } from '@/lib/share-image'
import FacebookShare from '@/app/components/FacebookShare'
import Link from 'next/link'
import { RELAUNCH_CITY_NAMES } from '@/lib/cities'
import { freeHelpPath } from '@/lib/free-help'
import { loadServiceCounts } from '@/lib/service-pages'
import { OPERATOR_CONTACT } from '@/lib/site-policy'
import { getSupabaseClient } from '@/lib/supabase'
import { SCHOOL_KIDS_CHECKED, schoolKidsCity, schoolKidsDates, schoolKidsDirectoryLinks, schoolKidsFor, schoolKidsPath, type SchoolKidsPlace } from '@/lib/school-kids'

export const runtime = 'nodejs'

const title = 'School Sign-Up, Buses, Child Care & Kids’ Sports: Tracy, Manteca, Lathrop & Mountain House | MoHoLocal'
const description = 'How to sign up for school, get a bus pass, find child care and join kids’ sports in Mountain House, Tracy, Lathrop and Manteca, with dates and phone numbers.'
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ city?: string | string[] }> }) {
  const city = schoolKidsCity((await searchParams).city)
  // Each city lists its own schools and programs, so each is its own page in search results.
  const pageUrl = `https://www.moholocal.com${schoolKidsPath(city ?? undefined)}`
  const pageTitle = city ? `${city}, CA School Sign-Up, Buses, Child Care & Kids’ Sports | MoHoLocal` : title
  const pageDescription = city ? `How to sign up for school, get a bus pass, find child care and join kids’ sports in or close to ${city}, with dates and phone numbers.` : description
  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: pageUrl,
      siteName: 'MoHoLocal',
      images: [shareImage(city)],
    },
  }
}

const linkClass = 'inline-flex min-h-11 items-center font-semibold text-emerald-800 underline underline-offset-4'
const mapUrl = (address: string) => `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: `${address}, CA` })}`

function PlaceCard({ place }: { place: SchoolKidsPlace }) {
  return <article className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5">
    <h3 className="text-lg font-bold text-[#18324f] break-words">{place.name}</h3>
    <p className="mt-1 text-slate-700">{place.what}</p>
    <dl className="mt-3 space-y-2 text-slate-800">
      {place.facts.map(fact => <div key={fact.label}><dt className="text-sm font-bold text-slate-900">{fact.label}</dt><dd>{fact.text}</dd></div>)}
      {place.address && <div><dt className="text-sm font-bold text-slate-900">Address</dt><dd><a href={mapUrl(place.address)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">{place.address}</a></dd></div>}
    </dl>
    <div className="mt-auto pt-3">
      {place.phone && <a href={`tel:+1${place.phone.replace(/\D/g, '')}`} aria-label={`Call ${place.name} at ${place.phone}`} className="inline-flex min-h-11 items-center rounded-xl bg-[#19352d] px-5 py-2 font-semibold text-white">Call {place.phone}</a>}
      <div className="mt-2 flex flex-wrap gap-x-5 text-sm">{[{ label: place.sourceLabel, href: place.source }, ...(place.more ?? [])].map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{link.label} ↗</a>)}</div>
      <p className="text-sm text-slate-600">Checked {place.checked ?? SCHOOL_KIDS_CHECKED}</p>
    </div>
  </article>
}

export default async function SchoolKidsPage({ searchParams }: { searchParams: Promise<{ city?: string | string[] }> }) {
  const city = schoolKidsCity((await searchParams).city)
  const groups = schoolKidsFor(city)
  const dates = schoolKidsDates(city)
  const counts = city ? await loadServiceCounts(getSupabaseClient(), [city]).catch(() => null) : null
  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
    <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-600"><Link href="/" className="inline-flex min-h-11 items-center underline">Home</Link><span aria-hidden="true" className="mx-2">/</span>School and kids</nav>
    <header className="rounded-3xl border border-[#e8e3d7] bg-[#f6f3eb] p-6 sm:p-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-[#18324f] sm:text-5xl">School and kids {city ? `in ${city}` : 'near you'}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate-700">Sign up for school, get a ride there, and find child care and kids’ sports{city ? ` in or close to ${city}` : ''}.</p>
      <nav aria-label="Choose a city" className="mt-5 flex flex-wrap gap-2">{[null, ...RELAUNCH_CITY_NAMES].map(name => <Link key={name ?? 'all'} href={schoolKidsPath(name ?? undefined)} aria-current={city === name ? 'page' : undefined} className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold ${city === name ? 'border-[#18324f] bg-[#18324f] text-white' : 'border-slate-300 bg-white text-slate-700'}`}>{name ?? 'All four cities'}</Link>)}</nav>
      <nav aria-label="On this page" className="mt-3 flex flex-wrap gap-x-5">{groups.map(group => <a key={group.key} href={`#${group.key}`} className={linkClass}>{group.title}</a>)}</nav>
      <FacebookShare url={`https://www.moholocal.com${schoolKidsPath(city ?? undefined)}`} what={city ? `school and kids help near ${city}` : 'school and kids help'} tone="outline" className="mt-3" />
    </header>

    {dates.length > 0 && <section aria-labelledby="dates-heading" className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
      <h2 id="dates-heading" className="text-xl font-bold">Dates coming up</h2>
      <ul className="mt-2 divide-y divide-amber-200">{dates.map(date => <li key={date.text} className="py-2"><strong>{date.when}:</strong> {date.text} <a href={date.source} target="_blank" rel="noopener noreferrer" aria-label={`Details: ${date.text}`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Details ↗</a></li>)}</ul>
    </section>}

    <section aria-labelledby="district-heading" className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
      <h2 id="district-heading" className="text-xl font-bold text-[#18324f]">Not sure which district you are in?</h2>
      <p className="mt-1 text-slate-700">The county’s school finder has a map of district lines and a phone number for every district.</p>
      <a href="https://www.sjcoe.org/schools/school-finder" target="_blank" rel="noopener noreferrer" className={linkClass}>County school finder ↗</a>
    </section>

    {groups.map(group => {
      const links = schoolKidsDirectoryLinks(group.key, city, counts)
      const gap = city ? group.gaps?.[city] : Object.values(group.gaps ?? {}).join(' ')
      return <section key={group.key} id={group.key} aria-labelledby={`${group.key}-heading`} className="mt-10 scroll-mt-20">
        <h2 id={`${group.key}-heading`} className="text-2xl font-bold text-[#18324f]">{group.title}</h2>
        {(group.places.length > 0 || !gap) && <p className="mt-2 max-w-3xl text-slate-700">{group.intro}</p>}
        {gap && <p className="mt-3 max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 text-slate-700">{gap}</p>}
        {links.length > 0 && <div className="mt-4">
          <h3 className="font-bold text-slate-900">Local businesses in our directory</h3>
          <div className="mt-2 flex flex-wrap gap-2">{links.map(link => <Link key={link.label} href={link.href} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#19352d] hover:border-[#19352d]">{link.label}{link.count ? <span className="font-normal text-slate-600">({link.count})</span> : null}</Link>)}</div>
        </div>}
        {group.places.length > 0 && <div className="mt-5 grid gap-4 md:grid-cols-2">{group.places.map(place => <PlaceCard key={place.name} place={place} />)}</div>}
      </section>
    })}

    <section aria-labelledby="more-heading" className="mt-10 rounded-2xl border border-[#e8e3d7] bg-[#f6f3eb] p-5">
      <h2 id="more-heading" className="text-xl font-bold text-[#18324f]">Also useful for families</h2>
      <div className="mt-1 flex flex-wrap gap-x-5"><Link href={`${freeHelpPath(city ?? undefined)}#school`} className={linkClass}>Free school meals and help →</Link><Link href={`/classes${city ? `?${new URLSearchParams({ city })}` : ''}`} className={linkClass}>Language, dance and music classes →</Link><Link href={`/events${city ? `?${new URLSearchParams({ city })}` : ''}`} className={linkClass}>Local events →</Link></div>
    </section>

    <p className="mt-10 border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-600">MoHoLocal does not run these programs and has not checked staff, safety or quality. Each card shows when we last checked the program’s own page. Dates, prices and rules can change, so confirm before you count on them. Know a program we missed, or see something wrong? <a href={`mailto:${OPERATOR_CONTACT}?subject=${encodeURIComponent('School and kids page')}`} className="inline-flex min-h-11 items-center underline">Tell us</a>.</p>
  </div>
}
