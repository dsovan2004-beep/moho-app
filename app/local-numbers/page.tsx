import type { Metadata } from 'next'
import Link from 'next/link'
import { shareImage } from '@/lib/share-image'
import { CITIES, RELAUNCH_CITY_NAMES } from '@/lib/cities'
import { loadNumbersRows, localNumbers } from '@/lib/local-numbers'
import { SERVICE_PAGES, loadServiceCounts, servicePagePath } from '@/lib/service-pages'
import { getSupabaseClient } from '@/lib/supabase'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
const title = 'What’s Open on Weekends in Tracy, Manteca, Lathrop & Mountain House: Local Numbers | MoHoLocal'
const description = 'How many local businesses list Saturday, Sunday and late hours, and how many providers serve each city, counted from the MoHoLocal directory.'
const url = 'https://www.moholocal.com/local-numbers'
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', siteName: 'MoHoLocal', images: [shareImage()] },
}

const NEEDS = ['plumbing', 'electrical-services', 'handyman', 'house-cleaning', 'landscaping', 'daycare', 'babysitting', 'dentists', 'auto-repair', 'dog-grooming', 'locksmiths', 'tutors']
const cell = 'px-1.5 py-2 sm:px-3 text-right tabular-nums'
const head = 'px-1.5 py-2 align-bottom sm:px-3 text-right font-semibold'
const percent = (value: number | null) => value === null ? 'Too few' : `${value}%`

function HoursTable({ caption, first, rows }: { caption: string; first: string; rows: ReturnType<typeof localNumbers>['cities'] }) {
  return <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="w-full text-xs sm:text-sm">
    <caption className="sr-only">{caption}</caption>
    <thead className="bg-[#f6f3eb] text-[#18324f]"><tr><th scope="col" className="px-2 py-2 align-bottom text-left sm:px-3 font-semibold">{first}</th><th scope="col" className={head}>With hours</th><th scope="col" className={head}>Saturday</th><th scope="col" className={head}>Sunday</th><th scope="col" className={head}>Till 10 PM+</th></tr></thead>
    <tbody className="divide-y divide-slate-100">{rows.map(row => <tr key={row.name}><th scope="row" className="px-2 py-2 align-bottom text-left sm:px-3 font-semibold text-slate-900">{row.name}</th><td className={cell}>{row.withHours} of {row.listings}</td><td className={cell}>{percent(row.saturday)}</td><td className={cell}>{percent(row.sunday)}</td><td className={cell}>{percent(row.late)}</td></tr>)}</tbody>
  </table></div>
}

export default async function LocalNumbersPage() {
  const db = getSupabaseClient()
  const [rows, counts] = await Promise.all([loadNumbersRows(db).catch(() => null), loadServiceCounts(db).catch(() => null)])
  const numbers = rows && localNumbers(rows)
  const today = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'America/Los_Angeles' }).format(new Date())
  return <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
    <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-600"><Link href="/" className="inline-flex min-h-11 items-center underline">Home</Link><span aria-hidden="true" className="mx-2">/</span>Local numbers</nav>
    <header className="rounded-3xl border border-[#e8e3d7] bg-[#f6f3eb] p-6 sm:p-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-[#18324f] sm:text-4xl">What’s open on weekends here?</h1>
      {numbers && numbers.total.sunday !== null
        ? <p className="mt-4 max-w-2xl leading-relaxed text-slate-700">Of {numbers.total.withHours} local businesses that list their hours with us, <strong>{numbers.total.saturday}% open on Saturday</strong> and <strong>{numbers.total.sunday}% open on Sunday</strong>.</p>
        : <p className="mt-4 text-slate-700">Counted from the MoHoLocal directory.</p>}
      <p className="mt-2 text-sm text-slate-600">Counted {today} for Mountain House, Tracy, Lathrop and Manteca.</p>
    </header>

    {!numbers && <p role="status" className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">These numbers could not load. Please refresh to try again.</p>}
    {numbers && <>
      <section aria-labelledby="by-city" className="mt-10"><h2 id="by-city" className="text-2xl font-bold text-[#18324f]">By city</h2><HoursTable caption="Share of listings open on weekends and late, by city" first="City" rows={numbers.cities} /></section>
      {numbers.categories.length > 0 && <section aria-labelledby="by-kind" className="mt-10"><h2 id="by-kind" className="text-2xl font-bold text-[#18324f]">By kind of business</h2><HoursTable caption="Share of listings open on weekends and late, by kind of business" first="Kind" rows={numbers.categories} /></section>}
    </>}

    {counts && <section aria-labelledby="who-serves" className="mt-10">
      <h2 id="who-serves" className="text-2xl font-bold text-[#18324f]">How many providers serve each city</h2>
      <p className="mt-2 text-sm text-slate-600">Businesses whose own website or page names the service and the city. Choose a number to see them.</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="w-full text-xs sm:text-sm">
        <caption className="sr-only">Providers per service and city</caption>
        <thead className="bg-[#f6f3eb] text-[#18324f]"><tr><th scope="col" className="px-2 py-2 align-bottom text-left sm:px-3 font-semibold">Service</th>{RELAUNCH_CITY_NAMES.map(name => <th key={name} scope="col" className={head}><Link href={`/${CITIES.find(city => city.name === name)!.slug}`} className="underline underline-offset-4">{name}</Link></th>)}</tr></thead>
        <tbody className="divide-y divide-slate-100">{NEEDS.map(key => SERVICE_PAGES.find(item => item.key === key)!).map(service => <tr key={service.key}><th scope="row" className="px-2 text-left sm:px-3 font-semibold text-slate-900">{service.label}</th>{RELAUNCH_CITY_NAMES.map(name => {
          const path = servicePagePath(name, service.key)!
          const count = counts.get(path) ?? 0
          return <td key={name} className="px-1.5 text-right sm:px-3 tabular-nums">{count ? <Link href={path} aria-label={`${count} for ${service.label.toLowerCase()} in ${name}`} className="inline-flex min-h-11 min-w-11 items-center justify-end underline underline-offset-4">{count}</Link> : 0}</td>
        })}</tr>)}</tbody>
      </table></div>
    </section>}

    <section aria-labelledby="how-counted" className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 text-slate-700">
      <h2 id="how-counted" className="text-xl font-bold text-[#18324f]">How we counted</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>These are businesses in our directory, not every business in town.</li>
        <li>Percentages use only listings that show regular hours we can read. Groups with fewer than 10 say “Too few”.</li>
        <li>Hours come from each business’s own website or page. Holidays and recent changes may differ.</li>
        <li>The numbers update as listings change. You are welcome to quote them with a link to this page and the date above.</li>
      </ul>
    </section>
  </div>
}
