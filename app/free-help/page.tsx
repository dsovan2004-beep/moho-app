import { shareImage } from '@/lib/share-image'
import FacebookShare from '@/app/components/FacebookShare'
import Link from 'next/link'
import { RELAUNCH_CITY_NAMES } from '@/lib/cities'
import { OPERATOR_CONTACT } from '@/lib/site-policy'
import { FREE_HELP_CHECKED, activeFreeHelpNotices, freeHelpCity, freeHelpFor, freeHelpPath, type FreeHelpPlace } from '@/lib/free-help'

export const runtime = 'nodejs'

const title = 'Free Food, Clothes & School Help in Tracy, Manteca, Lathrop & Mountain House | MoHoLocal'
const description = 'Where to get free groceries, meals, clothes and school help near Mountain House, Tracy, Lathrop and Manteca: who can go, when, and what to bring.'
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ city?: string | string[] }> }) {
  const city = freeHelpCity((await searchParams).city)
  // Each city lists its own places, so each is its own page in search results.
  const pageUrl = `https://www.moholocal.com${freeHelpPath(city ?? undefined)}`
  const pageTitle = city ? `Free Food, Clothes & School Help near ${city}, CA | MoHoLocal` : title
  const pageDescription = city ? `Where to get free groceries, meals, clothes and school help in or close to ${city}: who can go, when, and what to bring.` : description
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

function Address({ address }: { address: string }) {
  return <a href={mapUrl(address)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">{address}</a>
}

function PlaceCard({ place }: { place: FreeHelpPlace }) {
  return <article className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5">
    <h3 className="text-lg font-bold text-[#18324f] break-words">{place.name}</h3>
    <p className="mt-1 text-slate-700">{place.what}</p>
    <dl className="mt-3 space-y-2 text-slate-800">
      <div><dt className="text-sm font-bold text-slate-900">When</dt><dd>{place.when}</dd></div>
      {place.sites && <div><dt className="sr-only">Places</dt><dd><ul className="divide-y divide-slate-200 border-y border-slate-200">{place.sites.map(site => <li key={site.name} className="py-2">
        <p className="font-semibold">{site.name}</p>
        <p>{site.when}</p>
        <Address address={site.address} />
      </li>)}</ul></dd></div>}
      <div><dt className="text-sm font-bold text-slate-900">Who can go</dt><dd>{place.who}</dd></div>
      {place.bring && <div><dt className="text-sm font-bold text-slate-900">Bring</dt><dd>{place.bring}</dd></div>}
      {place.address && <div><dt className="text-sm font-bold text-slate-900">Where</dt><dd><Address address={place.address} /></dd></div>}
    </dl>
    <div className="mt-auto pt-3">
      {place.phone && <a href={`tel:+1${place.phone.replace(/\D/g, '')}`} aria-label={`Call ${place.name} at ${place.phone}`} className="inline-flex min-h-11 items-center rounded-xl bg-[#19352d] px-5 py-2 font-semibold text-white">Call {place.phone}</a>}
      <p className="mt-2 text-sm text-slate-600"><a href={place.source} target="_blank" rel="noopener noreferrer" className={linkClass}>{place.sourceLabel} ↗</a><span className="block">Checked {place.checked ?? FREE_HELP_CHECKED}</span></p>
    </div>
  </article>
}

export default async function FreeHelpPage({ searchParams }: { searchParams: Promise<{ city?: string | string[] }> }) {
  const city = freeHelpCity((await searchParams).city)
  const groups = freeHelpFor(city)
  const notices = activeFreeHelpNotices()
  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
    <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-600"><Link href="/" className="inline-flex min-h-11 items-center underline">Home</Link><span aria-hidden="true" className="mx-2">/</span>Free help</nav>
    <header className="rounded-3xl border border-[#e8e3d7] bg-[#f6f3eb] p-6 sm:p-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-[#18324f] sm:text-5xl">Free help near {city ?? 'you'}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate-700">Free food, clothes and school help{city ? ` in or close to ${city}` : ''}. See who can go, when, and what to bring.</p>
      <nav aria-label="Choose a city" className="mt-5 flex flex-wrap gap-2">{[null, ...RELAUNCH_CITY_NAMES].map(name => <Link key={name ?? 'all'} href={freeHelpPath(name ?? undefined)} aria-current={city === name ? 'page' : undefined} className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold ${city === name ? 'border-[#18324f] bg-[#18324f] text-white' : 'border-slate-300 bg-white text-slate-700'}`}>{name ?? 'All four cities'}</Link>)}</nav>
      <nav aria-label="On this page" className="mt-3 flex flex-wrap gap-x-5">{groups.map(group => <a key={group.key} href={`#${group.key}`} className={linkClass}>{group.title}</a>)}</nav>
      <FacebookShare url={`https://www.moholocal.com${freeHelpPath(city ?? undefined)}`} what={city ? `free help near ${city}` : 'free help'} tone="outline" className="mt-3" />
    </header>

    {notices.map(notice => <p key={notice.text} className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">{notice.text} <a href={notice.source} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Food bank notice ↗</a></p>)}

    <section aria-labelledby="call-211" className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
      <h2 id="call-211" className="text-xl font-bold text-[#18324f]">Not sure where to start? Call 211.</h2>
      <p className="mt-1 text-slate-700">211 San Joaquin can help you find food, housing, health care and other help. You can also text your ZIP code to 898211. In an emergency, call 911.</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-5"><a href="tel:211" className={linkClass}>Call 211</a><a href="tel:+18004369997" className={linkClass}>Or call 800-436-9997</a><a href="https://211sj.org/" target="_blank" rel="noopener noreferrer" className={linkClass}>211 San Joaquin ↗</a></div>
    </section>

    {groups.map(group => <section key={group.key} id={group.key} aria-labelledby={`${group.key}-heading`} className="mt-10 scroll-mt-20">
      <h2 id={`${group.key}-heading`} className="text-2xl font-bold text-[#18324f]">{group.title}</h2>
      <p className="mt-2 max-w-3xl text-slate-700">{group.intro}</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">{group.places.map(place => <PlaceCard key={place.name} place={place} />)}</div>
    </section>)}

    <p className="mt-10 border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-600">MoHoLocal does not run these programs. Each card shows when we last checked the program’s own page. Hours and rules can change, so call before you go. Know a free program we missed, or see something wrong? <a href={`mailto:${OPERATOR_CONTACT}?subject=${encodeURIComponent('Free help page')}`} className="inline-flex min-h-11 items-center underline">Tell us</a>.</p>
  </div>
}
