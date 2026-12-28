import React from 'react'
import Link from 'next/link'
import BusinessContactActions from '@/app/components/BusinessContactActions'
import BusinessLink from '@/app/components/BusinessLink'
import HoursText from '@/app/components/HoursText'
import ListingEvidence from '@/app/components/ListingEvidence'
import { categoryLook } from '@/lib/category-look'
import { latestCheck } from '@/lib/business-discovery'
import { goodToKnow } from '@/lib/good-to-know'
import { listingHours } from '@/lib/listing-hours'
import { listingPlace } from '@/lib/listing-place'
import type { Business } from '@/lib/supabase'

// The one listing card used by the directory, category pages and city service pages.
// Name, place and contact buttons lead; the dated check opens for its details and owner links.
export default function BusinessCard({ biz, city, service, returnTo, image, note, highlightCategory = false }: {
  biz: Business; city: string; service?: string; returnTo?: string; image?: string | null; note?: string; highlightCategory?: boolean
}) {
  const look = categoryLook(biz.category)
  const hours = listingHours(biz.hours)
  const facts = goodToKnow(latestCheck(biz.listing_checks)?.service_tags)
  const footerLink = 'inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]'
  return <article className="group min-w-0 rounded-2xl border border-slate-200 bg-white px-4 pb-2 pt-4 transition hover:border-slate-300 hover:shadow-md sm:p-5">
    <div className="sm:flex sm:items-start sm:gap-6">
      <div className="min-w-0 flex-1">
        <BusinessLink id={biz.id} city={city} service={service} returnTo={returnTo} className="flex min-h-12 items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
          {image
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={image} alt="" width={56} height={56} loading="lazy" className="h-12 w-12 shrink-0 rounded-xl object-cover sm:h-14 sm:w-14" />
            : <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl sm:h-14 sm:w-14 ${look.tint}`}>{look.emoji}</span>}
          <div className="min-w-0 flex-1">
            <h3 className="break-words text-base font-bold leading-snug text-slate-900 group-hover:text-[#1e3a5f] group-hover:underline group-hover:underline-offset-4 sm:text-lg">{biz.name}</h3>
            <p className="mt-0.5 truncate text-sm text-slate-600">{listingPlace(biz)}</p>
          </div>
        </BusinessLink>
        {biz.description && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{biz.description}</p>}
        {hours.length > 0 && <p className="mt-2 line-clamp-2 text-sm text-slate-700"><span aria-hidden="true">🕐 </span><span className="font-semibold">Hours:</span> <HoursText lines={hours} /></p>}
        {facts.length > 0 && <p className="mt-2 text-sm text-slate-700"><span className="font-semibold">Business says:</span> {facts.slice(0, 3).map((fact, i) => <React.Fragment key={fact}>{i > 0 && ' · '}<span className="whitespace-nowrap">{fact}</span></React.Fragment>)}{facts.length > 3 && ` · ${facts.length - 3} more`}</p>}
        {(biz.review_count ?? 0) > 0 && (biz.rating ?? 0) > 0 && <p className="mt-1 text-sm font-semibold text-slate-700"><span aria-hidden="true" className="text-amber-500">★</span> {biz.rating!.toFixed(1)} · {biz.review_count} {biz.review_count === 1 ? 'review' : 'reviews'}</p>}
        {note && <p className="mt-2 text-xs text-slate-600">{note}</p>}
      </div>
      <div className="sm:w-52 sm:shrink-0">
        <p className={`mb-2 hidden w-fit rounded-full px-2.5 py-0.5 text-xs font-medium sm:ml-auto sm:block ${highlightCategory ? 'border border-amber-200 bg-amber-50 text-amber-800' : 'bg-slate-100 text-slate-700'}`}>{biz.category}</p>
        <BusinessContactActions businessId={biz.id} city={city} businessName={biz.name} phone={biz.phone} website={biz.website} compact stacked />
      </div>
    </div>
    <ListingEvidence check={biz.listing_checks} basedIn={biz.city} compact>
      <div className="flex flex-wrap gap-x-4 font-semibold">
        <Link href={`/report-listing/${biz.id}?${new URLSearchParams({ city })}`} aria-label={`Suggest a correction for ${biz.name}`} className={footerLink}>Suggest a correction</Link>
        {!biz.claimed && <Link href={`/claim-listing/${biz.id}`} aria-label={`Claim listing for ${biz.name}`} className={footerLink}>Own this business? Claim listing</Link>}
      </div>
    </ListingEvidence>
  </article>
}
