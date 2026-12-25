import Link from 'next/link'
import { shareImage } from '@/lib/share-image'
import { RELAUNCH_CITY_NAMES } from '@/lib/cities'
import { CHIP_ROW, CHOSEN_CHIP } from '@/lib/chip-row'
import { getSupabaseClient } from '@/lib/supabase'
import { ITEM_PREFIX, ITEM_STATUS_LABEL, itemCity, itemDate, itemPath, readItem } from '@/lib/lost-items'
import { boardIsEmpty } from '@/lib/empty-boards'
import ItemSafety from '@/app/components/ItemSafety'

export const runtime = 'nodejs'
type Search = Promise<{ city?: string | string[]; status?: string | string[] }>
type Row = { id: string; title: string; description: string; city: string; status: string }

export async function generateMetadata({ searchParams }: { searchParams: Search }) {
  const city = itemCity((await searchParams).city)
  const title = `Lost and Found Items${city ? ` in ${city}` : ' in Tracy, Manteca, Lathrop & Mountain House'} | MoHoLocal`
  const description = `Lost or found a wallet, phone, keys or a package${city ? ` in ${city}` : ''}? See local reports, post your own for free, and message neighbors privately.`
  return {
    title, description,
    alternates: { canonical: 'https://www.moholocal.com/lost-items' },
    ...(await boardIsEmpty(getSupabaseClient(), 'items') ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description, url: `https://www.moholocal.com${itemPath(city)}`, siteName: 'MoHoLocal', images: [shareImage(city)] },
  }
}

const BADGE: Record<string, string> = { lost: 'bg-red-100 text-red-800', found: 'bg-amber-100 text-amber-900', reunited: 'bg-green-100 text-green-800' }
const chip = (chosen: boolean) => `inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold ${chosen ? `${CHOSEN_CHIP} border-[#18324f] bg-[#18324f] text-white` : 'border-slate-300 bg-white text-slate-700'}`

export default async function LostItemsPage({ searchParams }: { searchParams: Search }) {
  const params = await searchParams
  const city = itemCity(params.city)
  const status = typeof params.status === 'string' && params.status in ITEM_STATUS_LABEL ? params.status : null
  // Review and expiry are enforced by the table's public read policy.
  const { data, error } = await getSupabaseClient().from('lost_and_found').select('id,title,description,city,status').like('title', `${ITEM_PREFIX}%`)
    .in('city', city ? [city] : [...RELAUNCH_CITY_NAMES]).in('status', status ? [status] : Object.keys(ITEM_STATUS_LABEL))
    .order('created_at', { ascending: false }).limit(100)
  if (error) console.error('Lost items could not load:', error.code)
  const items = (data ?? []) as Row[]
  const post = (kind: string) => `/lost-items/post?${new URLSearchParams({ ...(city ? { city } : {}), status: kind })}`
  return <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
    <h1 className="text-3xl font-extrabold tracking-tight text-[#18324f]">Lost and found items{city ? ` in ${city}` : ''}</h1>
    <p className="mt-2 max-w-2xl text-slate-700">Wallets, phones, keys, and packages left at the wrong house. Free to post, and neighbors message you privately.</p>
    <div className="mt-4 flex flex-wrap gap-2">
      <Link href={post('lost')} className="inline-flex min-h-11 items-center rounded-xl bg-[#19352d] px-5 py-2 font-bold text-white">I lost something</Link>
      <Link href={post('found')} className="inline-flex min-h-11 items-center rounded-xl bg-[#19352d] px-5 py-2 font-bold text-white">I found something</Link>
      <Link href="/my-pet-reports" className="inline-flex min-h-11 items-center px-2 font-semibold underline underline-offset-4">My reports</Link>
    </div>
    <nav aria-label="Choose a city" className={`${CHIP_ROW} mt-5`}>{[null, ...RELAUNCH_CITY_NAMES].map(name => <Link key={name ?? 'all'} href={itemPath(name, status)} aria-current={city === name ? 'page' : undefined} className={chip(city === name)}>{name ?? 'All four cities'}</Link>)}</nav>
    <nav aria-label="Choose lost, found or returned" className={`${CHIP_ROW} mt-2`}>{[null, ...Object.keys(ITEM_STATUS_LABEL)].map(key => <Link key={key ?? 'all'} href={itemPath(city, key)} aria-current={status === key ? 'page' : undefined} className={chip(status === key)}>{key ? ITEM_STATUS_LABEL[key] : 'All'}</Link>)}</nav>
    {items.length ? <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(row => {
      const item = readItem(row)
      return <li key={row.id} className="min-w-0"><Link href={`/lost-items/${row.id}`} className="block h-full rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#19352d]">
        <p className="flex flex-wrap items-center gap-2 text-sm"><span className={`rounded-full px-3 py-1 font-bold ${BADGE[row.status]}`}>{ITEM_STATUS_LABEL[row.status]}</span><span className="text-slate-600">{row.city}</span></p>
        <h2 className="mt-3 break-words text-lg font-bold text-[#18324f]"><span aria-hidden="true">{item.emoji} </span>{item.name}</h2>
        <p className="mt-1 text-sm text-slate-600">{item.kind}</p>
        {item.where && <p className="mt-2 break-words text-slate-700">{item.where}</p>}
        {item.date && <p className="mt-1 text-sm text-slate-600">{itemDate(item.date)}</p>}
      </Link></li>
    })}</ul> : <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-700">
      <p className="font-bold">{error ? 'Reports couldn’t load' : 'No reports here right now'}</p>
      <p className="mt-1">{error ? 'Please refresh the page to try again.' : 'Lost or found something? Post it above so a neighbor can help.'}</p>
    </div>}
    <ItemSafety />
  </div>
}
