import React from 'react'
import { latestCheck } from '@/lib/business-discovery'
import { servicesOnly } from '@/lib/good-to-know'
import { checkDate, serviceAreaText, type ListingCheck } from '@/lib/listing-evidence'

export default function ListingEvidence({ check: incoming, compact = false, basedIn, children }: { check?: ListingCheck | ListingCheck[] | null; compact?: boolean; basedIn?: string; children?: React.ReactNode }) {
  const check = latestCheck(incoming)
  // The card already says where the business is based, so "Serves Tracy" adds nothing for a Tracy business that lists only Tracy.
  const areas = check?.service_areas ?? []
  const services = servicesOnly(check?.service_tags ?? [])
  const sameAsBase = areas.length === 1 && areas[0] === basedIn
  if (compact) return <details className="mt-2 border-t border-slate-100 pt-1 text-xs text-slate-600">
    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md leading-snug focus-visible:ring-2 focus-visible:ring-[#19352d] [&::-webkit-details-marker]:hidden">
      {check ? <span className="min-w-0 flex-1"><span aria-hidden="true" className="font-bold text-emerald-700">✓ </span><span className="font-semibold text-slate-700">Website info checked {checkDate(check.checked_at)}</span>{areas.length > 0 && !sameAsBase && <span className="block sm:inline"><span aria-hidden="true" className="hidden sm:inline"> · </span>Serves {serviceAreaText(areas)}</span>}</span>
        : <span className="min-w-0 flex-1">Contact and service details not independently rechecked</span>}
      <span className="shrink-0 font-semibold underline underline-offset-4">Details</span>
    </summary>
    <div className="pb-1">
      {check && <>
        {sameAsBase && <p className="mt-1">Serves {serviceAreaText(areas)}</p>}
        {services.length > 0 && <p className="mt-1">Services: {services.join(' · ')}</p>}
        <p className="mt-2 leading-relaxed">{check.scope_note}</p>
        <a href={check.source_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Official source ↗</a>
      </>}
      {children}
    </div>
  </details>
  if (!check) return <p className="text-xs text-slate-600">Current contact and service details have not been independently rechecked.</p>
  return <div className="text-sm text-slate-700">
    <p className="font-semibold"><span aria-hidden="true" className="text-emerald-700">✓ </span>Website info checked · {checkDate(check.checked_at)}</p>
    {check.service_areas.length > 0 && <p className="mt-1">Serves {serviceAreaText(check.service_areas)}</p>}
    {services.length > 0 && <p className="mt-1 text-xs">{services.join(' · ')}</p>}
    <details className="text-xs"><summary className="min-h-11 cursor-pointer content-center underline underline-offset-2">What was checked?</summary><p className="leading-relaxed">{check.scope_note}</p><a href={check.source_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center mt-2 underline">Official source ↗</a></details>
  </div>
}
