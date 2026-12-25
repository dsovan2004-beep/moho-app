import { localOrderNote } from '@/lib/listing-order'

// One short line on the page; the full rule opens on request.
export default function OrderNote({ city }: { city: string }) {
  return <details className="mb-2 text-sm text-slate-600 sm:mb-3">
    <summary className="flex min-h-9 cursor-pointer list-none flex-wrap items-center gap-x-2 [&::-webkit-details-marker]:hidden"><span>{city === 'All Cities' ? 'Local businesses first' : `Based in ${city} first`}</span><span className="font-semibold underline underline-offset-4">How this is ordered</span></summary>
    <p className="pb-2">{localOrderNote(city)}</p>
  </details>
}
