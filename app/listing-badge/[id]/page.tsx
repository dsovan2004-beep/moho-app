import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ListingBadge from '@/app/components/ListingBadge'
import { UUID } from '@/lib/directory-requests'
import { getSupabaseClient } from '@/lib/supabase'
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Badge for your website | MoHoLocal',
  robots: { index: false, follow: true },
}

export default async function ListingBadgePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!UUID.test(id)) notFound()
  const { data: business, error } = await getSupabaseClient().from('businesses').select('id,name')
    .eq('id', id).eq('status', 'approved').eq('verified', true).maybeSingle()
  if (!error && !business) notFound()

  return <div className="mx-auto max-w-2xl px-4 py-6 sm:py-10">
    <Link href={`/business/${id}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-[#19352d] underline underline-offset-4">← Back to the listing</Link>
    <h1 className="mt-2 text-2xl font-extrabold text-[#18324f] sm:text-3xl">A badge for your website</h1>
    {business ? <>
      <p className="mt-3 leading-relaxed text-slate-700">Run <strong className="break-words">{business.name}</strong>? Add this free badge to your own website so customers can find your MoHoLocal page.</p>
      <div className="mt-6"><ListingBadge businessId={business.id} /></div>
      <section aria-labelledby="badge-meaning" className="mt-6 text-sm leading-relaxed text-slate-700">
        <h2 id="badge-meaning" className="text-lg font-bold text-[#18324f]">Good to know</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>It says only that you are listed. It is not an award, a rating or a recommendation, so please keep the wording as it is.</li>
          <li>It does not track your visitors. Nothing loads from MoHoLocal unless someone taps the badge.</li>
          <li>It is optional and does not change where your listing appears here.</li>
          <li>Please take it down if your listing is removed or your business closes.</li>
        </ul>
      </section>
    </> : <p role="alert" className="mt-4 rounded-xl bg-amber-50 p-4 text-amber-900">We could not load this listing just now. Please refresh to try again.</p>}
  </div>
}
