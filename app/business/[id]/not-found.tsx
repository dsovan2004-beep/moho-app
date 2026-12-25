import Link from 'next/link'
import { CATEGORY_BY_SLUG } from '@/lib/category-pages'
import { CITIES, RELAUNCH_CITY_NAMES } from '@/lib/cities'

const LOCAL = CITIES.filter(city => RELAUNCH_CITY_NAMES.some(name => name === city.name))

export default function ListingNotFound() {
  return <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
    <h1 className="text-3xl font-bold text-[#19352d]">This listing isn’t available</h1>
    <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">We take a listing down when we can’t confirm its details. That doesn’t mean the business has closed. Search for it below, or browse similar places in your city.</p>
    <form action="/directory" className="mt-6 flex max-w-2xl flex-col gap-3 sm:flex-row">
      <label htmlFor="listing-search" className="sr-only">Search local businesses</label>
      <input id="listing-search" name="q" type="search" maxLength={100} placeholder="Business name or service" className="min-h-11 min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:ring-2 focus:ring-[#19352d]" />
      <button className="min-h-11 rounded-xl bg-[#19352d] px-6 py-3 font-semibold text-white hover:bg-[#294b40]">Search</button>
    </form>
    <div className="mt-10 grid gap-5 sm:grid-cols-2">{LOCAL.map(city => <section key={city.slug} className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="text-lg font-bold"><Link href={`/${city.slug}`} className="inline-flex min-h-11 items-center text-[#19352d] underline underline-offset-4">{city.name}</Link></h2>
      <div className="mt-2 flex flex-wrap gap-x-4">{Object.entries(CATEGORY_BY_SLUG).map(([slug, category]) => <Link key={slug} href={`/${city.slug}/${slug}`} className="inline-flex min-h-11 items-center text-sm text-slate-700 underline underline-offset-4">{category}</Link>)}</div>
    </section>)}</div>
  </div>
}
