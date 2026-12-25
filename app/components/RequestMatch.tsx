import Link from 'next/link'
import { requestHref, understandRequest } from '@/lib/local-request'

// Turns a neighbor's question into a link to the listings that may answer it.
export default function RequestMatch({ text, city, newTab = false }: { text: string; city: string; newTab?: boolean }) {
  const request = understandRequest(text)
  if (!request) return null
  const shownCity = request.city ?? city
  return <aside aria-label="Matching local listings" className="rounded-xl border border-[#dce5d5] bg-[#f0f4ec] px-4 py-3 text-sm text-slate-700">
    <p>Need someone now? You don’t have to wait for replies.</p>
    <Link href={requestHref(request, city)} {...(newTab ? { target: '_blank', rel: 'noopener' } : {})}
      className="inline-flex min-h-11 items-center font-bold text-[#19352d] underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-[#19352d]">
      See {request.label} {shownCity === 'All Cities' ? 'listings' : `for ${shownCity}`} →
    </Link>
  </aside>
}
