import { shareImage } from '@/lib/share-image'
import { listingHours } from '@/lib/listing-hours'
import DirectoryMeasurement, {MeasuredContactLink} from '@/app/components/DirectoryMeasurement'
import {businessMapQuery, googleReviewsHref} from '@/lib/business-map'
import {buildBusinessJsonLd} from '@/lib/business-json-ld'
import { serializeJsonLd } from '@/lib/json-ld'
import HoursText from '@/app/components/HoursText'
import ListingEvidence from '@/app/components/ListingEvidence'
import BusinessContactActions from '@/app/components/BusinessContactActions'
import { discoveryContext, directoryReturn, latestCheck, textContact } from '@/lib/business-discovery'
import { businessPhoneHref, businessWebsiteHref } from '@/lib/contact-links'
import { CHECK_COLUMNS } from '@/lib/listing-evidence'
import { PUBLIC_BUSINESS_COLUMNS } from '@/lib/supabase'
import { businessDescription, businessTitle } from '@/lib/business-metadata'
import { movedListing } from '@/lib/moved-listings'
import { loadMealGuides, servesMeal } from '@/lib/meal-guides'
import { MIN_INDEXED_PROVIDERS, SERVICE_PAGES, inServiceFilter, serviceCategories, servicePagePath, serviceTags } from '@/lib/service-pages'
import BusinessLink from '@/app/components/BusinessLink'
import { isLocalDiscoveryBusiness } from '@/lib/local-discovery'
export const runtime = 'nodejs'

import { getSupabaseClient, type Business, type BusinessImage } from '@/lib/supabase'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import ReviewSection from '@/app/components/ReviewSection'
import BusinessLogo from '@/app/components/BusinessLogo'
import ImageGallery from '@/app/components/ImageGallery'
import ListingFeedback from '@/app/components/ListingFeedback'
import ShareButton from '@/app/components/ShareButton'

import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ city?: string; service?: string; returnTo?: string | string[] }>
}

// ── Metadata ─────────────────────────────────────────────────────────────────
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const biz = await getBusiness(id)
  if (!biz) return { title: 'Listing not available | MoHoLocal' }

  const title = businessTitle(biz)
  const description = businessDescription(biz)

  return {
    title,
    description,
    alternates: { canonical: `https://www.moholocal.com/business/${biz.id}` },
    ...(!isLocalDiscoveryBusiness(biz.city, biz.listing_checks) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://www.moholocal.com/business/${id}`,
      siteName: 'MoHoLocal',
      // Not image_url: older rows hold unverified pictures, and a city photo could pass for the business.
      images: [shareImage()],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

// ── City / category slug maps (for internal links) ───────────────────────────

const CITY_TO_SLUG: Record<string, string> = {
  'Mountain House': 'mountain-house',
  'Tracy':          'tracy',
  'Lathrop':        'lathrop',
  'Manteca':        'manteca',
  'Brentwood':      'brentwood',
}

// Maps DB category name → city/category page slug  (/[city]/[category])
const CAT_TO_SLUG: Record<string, string> = {
  'Restaurants':      'restaurants',
  'Health & Wellness':'health-wellness',
  'Beauty & Spa':     'beauty-spa',
  'Retail':           'retail',
  'Education':        'education',
  'Automotive':       'automotive',
  'Real Estate':      'real-estate',
  'Home Services':    'home-services',
  'Pet Services':     'pet-services',
}

// Maps DB category name → best-of page slug  (/best/[category]/[city])
const CAT_TO_BEST_SLUG: Record<string, string> = {
  'Restaurants':      'restaurants',
  'Health & Wellness':'health-and-wellness',
  'Beauty & Spa':     'beauty-and-spa',
  'Retail':           'retail',
  'Education':        'education',
  'Automotive':       'automotive',
  'Real Estate':      'real-estate',
  'Home Services':    'home-services',
  'Pet Services':     'pet-services',
}

// ── City config ───────────────────────────────────────────────────────────────
const CITY_CFG: Record<string, { gradient: string; chip: string; emoji: string; accent: string }> = {
  'Mountain House': {
    gradient: 'linear-gradient(135deg,#1e3a5f 0%,#1e40af 100%)',
    chip: 'bg-blue-50 text-blue-700',
    emoji: '🏘️',
    accent: '#1e40af',
  },
  Tracy: {
    gradient: 'linear-gradient(135deg,#14532d 0%,#15803d 100%)',
    chip: 'bg-green-50 text-green-700',
    emoji: '🌿',
    accent: '#15803d',
  },
  Lathrop: {
    gradient: 'linear-gradient(135deg,#581c87 0%,#7e22ce 100%)',
    chip: 'bg-purple-50 text-purple-700',
    emoji: '🔮',
    accent: '#7e22ce',
  },
  Manteca: {
    gradient: 'linear-gradient(135deg,#7c2d12 0%,#c2410c 100%)',
    chip: 'bg-orange-50 text-orange-700',
    emoji: '🍊',
    accent: '#c2410c',
  },
  Brentwood: {
    gradient: 'linear-gradient(135deg,#134e4a 0%,#0d9488 100%)',
    chip: 'bg-teal-50 text-teal-700',
    emoji: '🌊',
    accent: '#0d9488',
  },
}

// ── Category emojis ───────────────────────────────────────────────────────────
function getCategoryEmoji(category: string): string {
  const c = category.toLowerCase()
  if (c.includes('restaurant') || c.includes('food') || c.includes('dining')) return '🍽️'
  if (c.includes('home') || c.includes('plumb') || c.includes('electric') || c.includes('repair')) return '🔧'
  if (c.includes('health') || c.includes('medical') || c.includes('doctor') || c.includes('dental') || c.includes('wellness')) return '🏥'
  if (c.includes('pet')) return '🐾'
  if (c.includes('beauty') || c.includes('salon') || c.includes('spa') || c.includes('hair')) return '💇'
  if (c.includes('auto') || c.includes('car') || c.includes('vehicle')) return '🚗'
  if (c.includes('edu') || c.includes('school') || c.includes('tutor') || c.includes('child')) return '🏫'
  if (c.includes('real estate') || c.includes('housing')) return '🏠'
  if (c.includes('retail') || c.includes('shop') || c.includes('store')) return '🛍️'
  if (c.includes('fit') || c.includes('gym') || c.includes('sport')) return '🏋️'
  return '🏢'
}

// ── Data fetching ─────────────────────────────────────────────────────────────
async function getBusiness(id: string) {
  const supabase = getSupabaseClient()
  const { data, error } = await supabase
    .from('businesses')
    .select(`${PUBLIC_BUSINESS_COLUMNS},listing_checks(${CHECK_COLUMNS})`)
    .eq('id', id)
    .eq('status', 'approved')
    .eq('verified', true)
    .single()
  if (error) return null
  return data as Business
}

async function getRelated(city: string, category: string, excludeId: string, tags: string[]) {
  const supabase = getSupabaseClient()
  let query = supabase.from('businesses')
    .select(`${PUBLIC_BUSINESS_COLUMNS},listing_checks!inner(${CHECK_COLUMNS})`)
    .eq('category', category).eq('status', 'approved').eq('verified', true)
    .contains('listing_checks.service_areas', [city]).neq('id', excludeId)
  if (tags.length) query = query.overlaps('listing_checks.service_tags', tags)
  const { data, error } = await query.order('name').limit(4)
  return { businesses: (data ?? []) as unknown as Business[], failed: !!error }
}

async function getBusinessImages(businessId: string) {
  const supabase = getSupabaseClient()
  const { data } = await supabase
    .from('business_images')
    .select('*')
    .eq('business_id', businessId)
    .eq('verified', true)
    .in('source', ['google_places', 'owner_upload', 'admin_verified'])
    .order('position', { ascending: true })
  return (data ?? []) as BusinessImage[]
}

// A missing or unavailable logo falls back to the category icon.
async function getBusinessLogo(businessId: string): Promise<string | null> {
  const { data, error } = await getSupabaseClient().rpc('business_logo', { bid: businessId })
  return !error && typeof data === 'string' ? data : null
}

// ── Star rating ───────────────────────────────────────────────────────────────
function StarRating({ rating, reviewCount }: { rating?: number; reviewCount?: number }) {
  if (!rating || !reviewCount || reviewCount <= 0) return null
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  return (
    <div className="flex items-center gap-2">
      <span className="flex text-amber-400 text-lg">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i}>{i < full ? '★' : i === full && half ? '½' : '☆'}</span>
        ))}
      </span>
      <span className="font-bold text-white">{rating.toFixed(1)}</span>
      {reviewCount !== undefined && reviewCount > 0 && (
        <span className="text-white/70 text-sm">({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})</span>
      )}
    </div>
  )
}

// ── Info row ──────────────────────────────────────────────────────────────────
function InfoRow({
  icon, label, value, href, internalHref, businessId, businessName, city, event,
}: {
  icon: string; label: string; value: string; href?: string; internalHref?: string; businessId?:string; businessName?:string; city?:string; event?:'call_click'|'sms_click'|'website_click'
}) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0">
      <span className="text-base shrink-0 mt-0.5">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider mb-0.5">{label}</p>
        {href ? (
          <MeasuredContactLink businessId={businessId} businessName={businessName} city={city} event={event}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm text-blue-600 hover:underline break-all"
          >
            {value}
          </MeasuredContactLink>
        ) : internalHref ? (
          <Link href={internalHref} className="inline-flex min-h-11 items-center text-sm text-blue-600 hover:underline break-all">
            {value}
          </Link>
        ) : (
          <p className="text-sm text-gray-800 break-words">{value}</p>
        )}
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default async function BusinessDetailPage({ params, searchParams }: PageProps) {
  const { id } = await params
  const biz = await getBusiness(id)
  if (!biz) {
    const moved = movedListing(id)
    if (moved) permanentRedirect(moved)
    notFound()
  }

  const search = await searchParams
  const context = discoveryContext(biz, search.city, search.service)
  const [relatedResult, images, logoId] = await Promise.all([
    getRelated(context.city, biz.category, biz.id, context.tags),
    getBusinessImages(biz.id),
    getBusinessLogo(biz.id),
  ])
  const related = relatedResult.businesses
  const returnQuery = new URLSearchParams({city: context.city, category: biz.category})
  if (context.service) returnQuery.set('service', context.service.key)
  const returnHref = directoryReturn(search.returnTo) ?? `/directory?${returnQuery}`
  const citySlug = CITY_TO_SLUG[context.city]
  const servicePath = context.service ? servicePagePath(context.city, context.service.key) : null
  const cityHref = citySlug ? `/${citySlug}` : `/directory?${returnQuery}`
  const categoryHref = servicePath ?? (citySlug && CAT_TO_SLUG[biz.category] ? `/${citySlug}/${CAT_TO_SLUG[biz.category]}` : `/directory?${returnQuery}`)
  const check = latestCheck(biz.listing_checks)
  const lists = (item: Business, tags: string[]) => latestCheck(item.listing_checks)?.service_tags.some(tag => tags.includes(tag))
  // Newer needs are linked only when at least two other listings here share them, so the page has something to compare.
  const checkedServices = SERVICE_PAGES.filter(item => serviceCategories(item).includes(biz.category)
    && check?.service_areas.includes(context.city) && lists(biz, serviceTags(item))
    && (inServiceFilter(item) || related.filter(other => lists(other, serviceTags(item))).length >= MIN_INDEXED_PROVIDERS - 1))
  const foods = biz.category === 'Restaurants' ? (await loadMealGuides(getSupabaseClient(), [biz.city]).catch(() => [])).filter(guide => servesMeal(biz, guide.meal)) : []
  const returnCity = new URL(returnHref, 'https://www.moholocal.com').searchParams.get('city')
  const returnLabel = returnCity === 'All Cities' ? 'all cities' : context.city
  const city = CITY_CFG[context.city] ?? CITY_CFG['Mountain House']
  const officeEmoji = CITY_CFG[biz.city]?.emoji ?? '📍'
  const catEmoji = getCategoryEmoji(biz.category)
  const phoneHref = businessPhoneHref(biz.phone)
  const websiteHref = businessWebsiteHref(biz.website)
  const textChannel = phoneHref ? textContact(websiteHref ?? undefined,biz.phone) : null
  const hasContact = !!(phoneHref || websiteHref || biz.contact_email)
  const hoursList = listingHours(biz.hours)

  const jsonLd = buildBusinessJsonLd(biz)
  // Gallery images are now filtered at query level:
  // getBusinessImages() only returns verified=true + source in (google_places, owner_upload, admin_verified)
  const verifiedImages = images

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-8">
      <DirectoryMeasurement businessId={biz.id} city={context.city} />

      {/* JSON-LD structured data for Google rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <Link href={returnHref} className="mb-1 sm:mb-3 inline-flex min-h-11 items-center rounded-md px-2 text-sm font-semibold text-[#19352d] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">← Back to {returnLabel} results</Link>

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="hidden sm:flex text-sm text-slate-500 mb-5 items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-blue-600 transition">Home</Link>
        <span>›</span>
        <Link
          href={cityHref}
          className="hover:text-blue-600 transition"
        >
          {CITY_CFG[context.city]?.emoji ?? '📍'} {context.city}
        </Link>
        <span>›</span>
        <Link
          href={categoryHref}
          className="hover:text-blue-600 transition"
        >
          {servicePath ? context.service!.label : biz.category}
        </Link>
        <span>›</span>
        <span className="text-gray-700 font-medium truncate">{biz.name}</span>
      </nav>

      {/* ── Hero Banner ── */}
      <div
        className="rounded-2xl p-5 sm:p-8 mb-6"
        style={{ background: city.gradient }}
      >
        {/* Hero layout:
            mobile  → icon+info in a row, then action buttons full-width below
            sm+     → icon | info (flex-1) | action buttons (shrink-0) in a row   */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">

          {/* Icon + core info — always paired together */}
          <div className={`flex ${logoId ? 'flex-col min-[400px]:flex-row' : 'flex-row'} items-start gap-4 flex-1 min-w-0`}>

            {/* Logo / icon */}
            <BusinessLogo id={logoId} name={biz.name} fallback={catEmoji} />

            {/* Core info */}
            <div className="flex-1 min-w-0">
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-2">
                {biz.verified && (
                  <span className="inline-flex items-center gap-1 bg-green-400/20 border border-green-300/40 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    Listing approved
                  </span>
                )}
                {biz.claimed && (
                  <span className="inline-flex items-center gap-1 bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    Owner claim approved
                  </span>
                )}
              </div>

              <h1 className="text-xl sm:text-3xl font-extrabold text-white mb-1 leading-tight break-words">
                {biz.name}
              </h1>

              {biz.description && <p className="mb-3 line-clamp-2 break-words text-sm leading-relaxed text-white/90">{biz.description}</p>}

              <div className="flex flex-wrap gap-2 mb-3">
                <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {catEmoji} {biz.category}
                </span>
                <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  📍 {biz.city === 'Service area only' ? 'Office location not listed' : `${biz.city}, CA`}
                </span>
                {(biz.rating ?? 0) > 0 && (biz.review_count ?? 0) > 0 && (
                  <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    ⭐ {biz.rating?.toFixed(1)}
                    {biz.review_count ? ` · ${biz.review_count} ${biz.review_count === 1 ? 'review' : 'reviews'}` : ''}
                  </span>
                )}
              </div>

              <StarRating rating={biz.rating} reviewCount={biz.review_count} />
            </div>
          </div>{/* end icon+info */}

          {/* Action buttons — full width on mobile, auto-width on sm+ */}
          <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
            <BusinessContactActions businessId={biz.id} city={context.city} businessName={biz.name} phone={biz.phone} website={biz.website} tone="dark" />
            {biz.address && (
              <MeasuredContactLink businessId={biz.id} city={context.city} event="directions_click"
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(businessMapQuery(biz.address,biz.city))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 flex items-center justify-center bg-white/15 border border-white/30 text-white font-semibold text-sm px-5 py-2.5 rounded-xl text-center hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 transition"
              >
                📍 Get Directions
              </MeasuredContactLink>
            )}
            <ShareButton businessName={biz.name} businessId={biz.id} city={context.city} />

            {!hasContact && (
              <Link
                href={`/claim-listing/${biz.id}`}
                className="min-h-11 flex items-center justify-center bg-white/15 border border-white/30 text-white font-semibold text-sm px-5 py-2.5 rounded-xl text-center hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 transition"
              >
                🏷️ Claim &amp; Add Contact Info
              </Link>
            )}
          </div>
        </div>
      </div>

      {hoursList.length > 0 && <section aria-labelledby="hours-heading" className="mb-4 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800">
        <h2 id="hours-heading" className="font-bold"><span aria-hidden="true">🕐 </span>Hours</h2>
        <ul className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">{hoursList.map((line, i) => <li key={i} className="break-words"><HoursText lines={[line]} /></li>)}</ul>
        <p className="mt-2 text-xs text-slate-600">Hours can change, so check with the business before you go.</p>
      </section>}
      <div className="mb-4"><ListingEvidence check={biz.listing_checks} /></div>
      <ListingFeedback key={biz.id} businessId={biz.id} businessName={biz.name} reportHref={`/report-listing/${biz.id}?${new URLSearchParams({city:context.city})}`} />

      {/* ── Photo Gallery ── only verified Google Places / owner / admin images */}
      {verifiedImages.length > 0 && (
        <div className="mb-8">
          <ImageGallery
            images={verifiedImages}
            businessName={biz.name}
            accentColor={city.accent}
          />
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">

        {/* ── Main content ── */}
        <div className="flex-1 min-w-0 space-y-6">

          {/* About */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 className="text-base font-bold text-gray-900 mb-3">About {biz.name}</h2>
            {biz.description ? (
              <p className="text-gray-600 leading-relaxed text-sm">{biz.description}</p>
            ) : (
              <p className="text-gray-400 text-sm italic">
                No description yet.{' '}
                <Link href={`/claim-listing/${biz.id}`} className="text-blue-500 hover:underline not-italic">
                  Own this business? Add one →
                </Link>
              </p>
            )}
            <div className="flex flex-wrap gap-2 mt-4">
              <Link
                href={`/directory?${returnQuery}`}
                className={`text-xs font-semibold px-3 py-1 rounded-full hover:opacity-80 transition ${city.chip}`}
              >
                {catEmoji} {biz.category}
              </Link>
              <Link
                href={`/directory?${returnQuery}`}
                className={`text-xs font-semibold px-3 py-1 rounded-full hover:opacity-80 transition ${city.chip}`}
              >
                {CITY_CFG[context.city]?.emoji ?? '📍'} {context.city}
              </Link>
            </div>
            {checkedServices.length > 0 && <p className="mt-4 text-sm text-slate-600">Compare other providers in {context.city}: {checkedServices.map((item, index) => {
              const href = servicePagePath(context.city, item.key)
              return href && <span key={item.key}>{index > 0 && ' · '}<Link href={href} className="inline-flex min-h-11 items-center font-semibold text-[#19352d] underline underline-offset-4">{item.label}</Link></span>
            })}</p>}
            {foods.length > 0 && <p className="mt-4 text-sm text-slate-600">More places in {biz.city}: {foods.map((guide, index) => <span key={guide.path}>{index > 0 && ' · '}<Link href={guide.path} className="inline-flex min-h-11 items-center font-semibold text-[#19352d] underline underline-offset-4">{guide.label}</Link></span>)}</p>}
          </div>

          {/* Reviews */}
          <ReviewSection
            businessId={biz.id}
            businessName={biz.name}
            initialRating={biz.rating}
            initialCount={biz.review_count}
            googleHref={googleReviewsHref(biz.name, biz.address, biz.city, context.city)}
          />
        </div>

        {/* ── Sidebar ── */}
        <aside className="lg:w-72 shrink-0 space-y-4">

          {/* Contact Card */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <h2 className="text-sm font-bold text-gray-900 mb-3">📋 Contact &amp; Info</h2>

            {biz.address && (
              <InfoRow
                icon="📍"
                label="Address"
                value={biz.address}
                href={`https://maps.google.com/?q=${encodeURIComponent(businessMapQuery(biz.address,biz.city))}`}
              />
            )}
            {phoneHref && (
              <InfoRow businessId={biz.id} businessName={biz.name} city={context.city} event={textChannel?'sms_click':'call_click'} icon="📞" label={textChannel ? "Text" : "Phone"} value={biz.phone!} href={textChannel?.href ?? phoneHref} />
            )}
            {websiteHref && (
              <InfoRow
                icon="🌐"
                label="Website"
                businessId={biz.id} businessName={biz.name} city={context.city} event="website_click"
                value={websiteHref.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                href={websiteHref}
              />
            )}
            {biz.contact_email && !biz.phone && (
              <InfoRow
                icon="✉️"
                label="Email"
                value={biz.contact_email}
                href={`mailto:${biz.contact_email}`}
              />
            )}
            <InfoRow
              icon="🏙️"
              label="City / base"
              value={`${officeEmoji} ${biz.city === 'Service area only' ? 'Office location not listed' : `${biz.city}, CA`}`}
            />
            <InfoRow
              icon="📂"
              label="Category"
              value={`${catEmoji} ${biz.category}`}
              internalHref={`/directory?${returnQuery}`}
            />

            {/* No contact info fallback */}
            {!hasContact && (
              <div className="mt-3 p-3 bg-amber-50 rounded-xl text-xs text-amber-700 leading-relaxed">
                📬 No contact info on file yet.{' '}
                <Link href={`/claim-listing/${biz.id}`} className="font-semibold underline">
                  Request ownership review
                </Link>{' '}
                so the team can follow up on listing corrections.
              </div>
            )}

            <BusinessContactActions businessId={biz.id} city={context.city} businessName={biz.name} phone={biz.phone} website={biz.website} />
            {biz.contact_email && !biz.phone && (
              <a
                href={`mailto:${biz.contact_email}`}
                className="mt-2 block w-full text-center text-sm font-semibold py-3 rounded-xl border border-gray-200 text-gray-700 hover:border-blue-400 hover:text-blue-700 transition"
              >
                ✉️ Send Email
              </a>
            )}
          </div>

          {/* Map & Directions */}
          {biz.address && (
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <iframe
                title={`Map for ${biz.name}`}
                width="100%"
                height="190"
                loading="lazy"
                allowFullScreen
                style={{ border: 0 }}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(businessMapQuery(biz.address,biz.city))}&output=embed`}
              />
              <div className="p-3">
                <MeasuredContactLink businessId={biz.id} city={context.city} event="directions_click"
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(businessMapQuery(biz.address,biz.city))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 flex items-center justify-center w-full text-center text-sm font-bold py-2.5 rounded-xl transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700"
                  style={{ backgroundColor: '#f59e0b', color: '#1e3a5f' }}
                >
                  📍 Get Directions
                </MeasuredContactLink>
              </div>
            </div>
          )}

          {/* ── Claim listing CTA ─────────────────────────────────────── */}
          {!biz.claimed && (
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl">🏷️</span>
                <div>
                  <p className="text-sm font-bold text-gray-900 leading-snug">
                    Is this your business?
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                    Request ownership review. Once approved, you can add photos and see how often your page was viewed and tapped.
                  </p>
                </div>
              </div>
              <Link
                href={`/claim-listing/${biz.id}`}
                className="block w-full text-center text-sm font-bold py-2.5 rounded-xl text-white transition hover:opacity-90"
                style={{ backgroundColor: city.accent }}
              >
                Claim This Business →
              </Link>
              <p className="text-[10px] text-gray-400 text-center mt-2">Free · Ownership is assigned after review</p>
            </div>
          )}

          {/* Best Of link */}
          <Link href="/my-businesses" className="min-h-11 flex items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700">Owner? See your numbers, manage photos →</Link>
          <Link rel="nofollow" href={`/listing-badge/${biz.id}`} className="min-h-11 flex items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700">Owner? Get a badge for your website →</Link>
          {CAT_TO_BEST_SLUG[biz.category] && (
            <Link
              href={`/directory?${returnQuery}`}
              className="min-h-11 flex items-center justify-center w-full text-center text-xs font-semibold py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:border-blue-400 hover:text-blue-700 transition"
            >
              Browse {biz.category}
            </Link>
          )}

          {/* Report listing */}
          <Link
            href={`/report-listing/${biz.id}?${new URLSearchParams({city:context.city})}`}
            className="min-h-11 flex items-center justify-center w-full text-center text-xs text-slate-600 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 transition py-2"
          >
            🚩 Report this listing
          </Link>

          {/* Back to city link */}
          <Link
            href={returnHref}
            className="min-h-11 flex items-center justify-center text-center text-sm text-slate-600 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 transition py-2"
          >
            ← Back to {returnLabel} results
          </Link>
        </aside>
      </div>

      <Link href={returnHref} className="mt-8 inline-flex min-h-11 items-center font-semibold text-[#19352d] underline">← Back to {returnLabel} results</Link>
      {/* ── Related Businesses ── */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            More options serving {context.city}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {related.map((r) => (
              <article key={r.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <BusinessLink id={r.id} city={context.city} service={context.service?.key} returnTo={returnHref} className="inline-flex min-h-11 items-center text-base font-bold text-[#19352d] underline-offset-4 hover:underline">
                  {r.name} →
                </BusinessLink>
                <p className="mt-1 text-xs text-slate-500">{r.city === 'Service area only' ? 'Office location not listed' : `Based in ${r.city}`}</p>
                <BusinessContactActions businessId={r.id} city={context.city} businessName={r.name} phone={r.phone} website={r.website} compact />
                <ListingEvidence check={r.listing_checks} basedIn={r.city} compact />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ── No related: suggest browsing category ── */}
      {related.length === 0 && (
        <section className="mt-12 text-center py-8 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-gray-500 text-sm mb-3">
            {relatedResult.failed ? 'Related providers could not be loaded. Please try again.' : `No other website-checked options with matching services for ${context.city} in this shortlist yet.`}
          </p>
          <Link
            href={returnHref}
            className="text-sm font-semibold text-blue-600 hover:underline"
          >
            Back to {returnLabel} results →
          </Link>
        </section>
      )}
    </div>
  )
}
