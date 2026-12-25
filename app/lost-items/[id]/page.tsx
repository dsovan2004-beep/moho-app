import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { UUID } from '@/lib/directory-requests'
import { OPERATOR_CONTACT } from '@/lib/site-policy'
import { getSupabaseClient } from '@/lib/supabase'
import { socialDate } from '@/lib/pet-social'
import { ITEM_STATUS_LABEL, isItemReport, itemDate, itemPath, readItem } from '@/lib/lost-items'
import ItemContact from '@/app/components/ItemContact'
import ItemSafety from '@/app/components/ItemSafety'

export const runtime = 'nodejs'
export const metadata = { title: 'Lost or Found Item | MoHoLocal', robots: { index: false, follow: true } }

export default async function LostItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!UUID.test(id)) notFound()
  const { data, error } = await getSupabaseClient().from('lost_and_found').select('id,title,description,city,status,created_at,status_confirmed_at').eq('id', id).maybeSingle()
  if (error) throw new Error('This report could not load. Please retry.')
  if (!data) notFound()
  if (!isItemReport(data)) redirect(`/lost-and-found/${id}`)
  const item = readItem(data)
  return <div className="mx-auto max-w-3xl px-4 py-8">
    <Link href={itemPath(data.city)} className="inline-flex min-h-11 items-center text-sm underline">← Items in {data.city}</Link>
    <header className="mt-2 rounded-2xl border border-[#e8e3d7] bg-[#f6f3eb] p-6">
      <p className="font-bold text-slate-700">{ITEM_STATUS_LABEL[data.status] ?? 'Reported'} · {item.kind}</p>
      <h1 className="mt-2 break-words text-3xl font-bold text-[#19352d]"><span aria-hidden="true">{item.emoji} </span>{item.name}</h1>
      <dl className="mt-4 space-y-2 text-slate-800">
        <div><dt className="inline font-bold">Where: </dt><dd className="inline break-words">{item.where ? `${item.where}, ` : ''}{data.city}</dd></div>
        {item.date && <div><dt className="inline font-bold">When: </dt><dd className="inline">{itemDate(item.date)}</dd></div>}
      </dl>
      {item.details && <p className="mt-4 whitespace-pre-wrap break-words text-slate-800">{item.details}</p>}
      <p className="mt-4 text-sm text-slate-600">{data.status_confirmed_at ? `Last updated by the person who posted it ${socialDate(data.status_confirmed_at)}.` : `Posted ${socialDate(data.created_at)}.`}</p>
    </header>
    {data.status === 'reunited' && <p className="mt-6 rounded-2xl border border-green-300 bg-green-50 p-5 font-semibold text-green-900">The person who posted this says it was returned.</p>}
    <ItemContact reportId={id} status={data.status} />
    <ItemSafety />
    <p className="mt-6 text-sm text-slate-600">Does this post show something private, or look wrong? <a href={`mailto:${OPERATOR_CONTACT}?subject=${encodeURIComponent('Lost item post')}&body=${encodeURIComponent(`https://www.moholocal.com/lost-items/${id}`)}`} className="inline-flex min-h-11 items-center underline">Tell us</a>.</p>
  </div>
}
