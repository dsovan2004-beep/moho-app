import ListingEvidence from '@/app/components/ListingEvidence'
import { CHECK_COLUMNS } from '@/lib/listing-evidence'
import { serializeJsonLd } from '@/lib/json-ld'
import { PUBLIC_BUSINESS_COLUMNS } from '@/lib/supabase'
import { isLocalDiscoveryCity } from '@/lib/local-discovery'
export const runtime = 'nodejs'

import { getSupabaseClient, type Business } from '@/lib/supabase'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { cache } from 'react'
import type { Metadata } from 'next'
import BusinessLink from '@/app/components/BusinessLink'
import { categoryRedirect, categoryFromSlug, categoryMetadata } from '@/lib/category-pages'
import { UUID } from '@/lib/directory-requests'
import { outsideCoverage } from '@/lib/directory-scope'
import { servicePageFromSlugs, servicePageMetadata } from '@/lib/service-pages'
import ServicePage, { getServiceProviders } from './ServicePage'

// ── Slug maps ─────────────────────────────────────────────────────────────────

const CITY_MAP: Record<string, string> = {
  'mountain-house': 'Mountain House',
  'tracy':          'Tracy',
  'lathrop':        'Lathrop',
  'manteca':        'Manteca',
  'brentwood':      'Brentwood',
  // South Bay — FIFA / discovery traffic expansion
  'san-jose':       'San Jose',
  'santa-clara':    'Santa Clara',
  'sunnyvale':      'Sunnyvale',
}

const COUNTY_MAP: Record<string, string> = {
  'Mountain House': 'San Joaquin County',
  'Tracy':          'San Joaquin County',
  'Lathrop':        'San Joaquin County',
  'Manteca':        'San Joaquin County',
  'Brentwood':      'Contra Costa County',
  'San Jose':       'Santa Clara County',
  'Santa Clara':    'Santa Clara County',
  'Sunnyvale':      'Santa Clara County',
}

// ── Discovery page links per city/category ────────────────────────────────────
// Kept as a static map so the dynamic template can inject relevant local guides
// without any extra DB queries.
const DISCOVERY_LINKS: Record<string, Array<{ href: string; label: string; emoji: string }>> = {
  'tracy/restaurants': [
    { href: '/best-restaurants-tracy',        label: 'Best Restaurants in Tracy',   emoji: '🍽️' },
    { href: '/best-pizza-tracy',              label: 'Best Pizza in Tracy',         emoji: '🍕' },
    { href: '/best-breakfast-tracy',          label: 'Best Breakfast in Tracy',     emoji: '🍳' },
    { href: '/best-family-restaurants-tracy', label: 'Family Restaurants in Tracy', emoji: '👨‍👩‍👧' },
    { href: '/best-coffee-tracy',             label: 'Best Coffee in Tracy',        emoji: '☕' },
  ],
  'tracy/beauty-spa': [
    { href: '/best-hair-salon-tracy', label: 'Best Hair Salons in Tracy', emoji: '💇' },
    { href: '/best-nail-salon-tracy', label: 'Best Nail Salons in Tracy', emoji: '💅' },
  ],
  'tracy/health-wellness': [
    { href: '/best-dentists-tracy', label: 'Best Dentists in Tracy', emoji: '🦷' },
  ],
  'mountain-house/restaurants': [
    { href: '/best-pizza-mountain-house',     label: 'Best Pizza in Mountain House',     emoji: '🍕' },
    { href: '/best-breakfast-mountain-house', label: 'Best Breakfast in Mountain House', emoji: '🍳' },
    { href: '/best-lunch-mountain-house',     label: 'Best Lunch in Mountain House',     emoji: '🥗' },
  ],
  'mountain-house/health-wellness': [
    { href: '/best-dentists-mountain-house', label: 'Best Dentists in Mountain House', emoji: '🦷' },
  ],
  'mountain-house/beauty-spa': [
    { href: '/best-hair-salon-mountain-house', label: 'Best Hair Salons in Mountain House', emoji: '💇' },
    { href: '/best-nail-salon-mountain-house', label: 'Best Nail Salons in Mountain House', emoji: '💅' },
  ],
  'manteca/restaurants': [
    { href: '/best-brunch-manteca',    label: 'Best Brunch in Manteca',    emoji: '🥞' },
    { href: '/best-pizza-manteca',     label: 'Best Pizza in Manteca',     emoji: '🍕' },
    { href: '/best-breakfast-manteca', label: 'Best Breakfast in Manteca', emoji: '🍳' },
    { href: '/best-dinner-manteca',    label: 'Best Dinner in Manteca',    emoji: '🌙' },
  ],
  'manteca/health-wellness': [
    { href: '/best-dentists-manteca', label: 'Best Dentists in Manteca', emoji: '🦷' },
  ],
  'manteca/beauty-spa': [
    { href: '/best-hair-salon-manteca', label: 'Best Hair Salons in Manteca', emoji: '💇' },
    { href: '/best-nail-salon-manteca', label: 'Best Nail Salons in Manteca', emoji: '💅' },
  ],
  'lathrop/restaurants': [
    { href: '/best-restaurants-tracy',        label: 'Best Restaurants Nearby (Tracy)',  emoji: '🍽️' },
    { href: '/best-family-restaurants-tracy', label: 'Family Restaurants in Tracy',      emoji: '👨‍👩‍👧' },
    { href: '/best-pizza-tracy',              label: 'Best Pizza in Tracy',              emoji: '🍕' },
  ],
}

// ── City config ───────────────────────────────────────────────────────────────

const CITY_CFG: Record<string, { gradient: string; chip: string; emoji: string; tagline: string }> = {
  'Mountain House': {
    gradient: 'linear-gradient(135deg,#1e3a5f 0%,#1e40af 100%)',
    chip: 'bg-blue-50 text-blue-700',
    emoji: '🏘️',
    tagline: "California's newest master-planned community",
  },
  Tracy: {
    gradient: 'linear-gradient(135deg,#14532d 0%,#15803d 100%)',
    chip: 'bg-green-50 text-green-700',
    emoji: '🌿',
    tagline: 'A fast-growing Central Valley hub',
  },
  Lathrop: {
    gradient: 'linear-gradient(135deg,#581c87 0%,#7e22ce 100%)',
    chip: 'bg-purple-50 text-purple-700',
    emoji: '🔮',
    tagline: 'One of San Joaquin County\'s fastest-growing cities',
  },
  Manteca: {
    gradient: 'linear-gradient(135deg,#7c2d12 0%,#c2410c 100%)',
    chip: 'bg-orange-50 text-orange-700',
    emoji: '🍊',
    tagline: 'Small-town charm with big-city conveniences',
  },
  Brentwood: {
    gradient: 'linear-gradient(135deg,#134e4a 0%,#0d9488 100%)',
    chip: 'bg-teal-50 text-teal-700',
    emoji: '🌊',
    tagline: "One of the East Bay's most dynamic communities",
  },
  // South Bay — FIFA / discovery traffic expansion (Fix #10)
  'San Jose': {
    gradient: 'linear-gradient(135deg,#1e3a5f 0%,#0369a1 100%)',
    chip: 'bg-sky-50 text-sky-700',
    emoji: '🏙️',
    tagline: "Silicon Valley's largest city",
  },
  'Santa Clara': {
    gradient: 'linear-gradient(135deg,#7e1d1d 0%,#b91c1c 100%)',
    chip: 'bg-red-50 text-red-700',
    emoji: '🏟️',
    tagline: "Home to Levi's Stadium",
  },
  Sunnyvale: {
    gradient: 'linear-gradient(135deg,#78350f 0%,#d97706 100%)',
    chip: 'bg-amber-50 text-amber-700',
    emoji: '☀️',
    tagline: "One of the Bay Area's most livable cities",
  },
}

// ── Category emoji ────────────────────────────────────────────────────────────

function getCategoryEmoji(category: string): string {
  const c = category.toLowerCase()
  if (c.includes('restaurant') || c.includes('food')) return '🍽️'
  if (c.includes('home') || c.includes('plumb') || c.includes('contractor')) return '🔧'
  if (c.includes('health') || c.includes('medical') || c.includes('dental')) return '🏥'
  if (c.includes('pet')) return '🐾'
  if (c.includes('beauty') || c.includes('salon') || c.includes('spa')) return '💇'
  if (c.includes('auto') || c.includes('car')) return '🚗'
  if (c.includes('edu') || c.includes('school') || c.includes('tutor') || c.includes('child')) return '🏫'
  if (c.includes('real estate') || c.includes('housing')) return '🏠'
  if (c.includes('retail') || c.includes('shop')) return '🛍️'
  return '🏢'
}

// ── SEO intro copy ─────────────────────────────────────────────────────────────

function getIntroCopy(category: string, city: string, cfg: { tagline: string }, county: string): string {
  const cat = category.toLowerCase()
  return `Looking for ${cat} in ${city}, CA? Browse approved listings based in this city, plus providers from nearby whose website names it in their service area. Information checks vary by listing. Compare dates and sources, then confirm service area, availability and pricing directly.`
}

// ── SEO Metadata ──────────────────────────────────────────────────────────────

interface PageProps {
  params: Promise<{ city: string; category: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: citySlug, category: categorySlug } = await params
  const servicePage = servicePageFromSlugs(citySlug, categorySlug)
  if (servicePage) {
    const { city, service } = servicePage
    const providers = await getServiceProviders(city.name, service.tag, service.category)
    return servicePageMetadata(city, service, providers?.length ?? null, providers?.map(biz => biz.name))
  }
  const city     = CITY_MAP[citySlug]
  const category = categoryFromSlug(categorySlug)
  if (!city || !category) return { title: 'MoHoLocal' }

  const businesses = await getBusinesses(city, category).catch(() => null)
  const indexable = isLocalDiscoveryCity(city) && businesses?.length !== 0
  return {
    ...categoryMetadata(city, citySlug, category, categorySlug, businesses?.map(biz => biz.name) ?? null),
    ...(!indexable ? { robots: { index: false, follow: true } } : {}),
  }
}

// ── Data fetching ─────────────────────────────────────────────────────────────

// Listings based in the city, plus those elsewhere whose dated check names it.
const getBusinesses = cache(async (city: string, category: string): Promise<Business[]> => {
  const supabase = getSupabaseClient()
  let ids: string[] = []
  if (isLocalDiscoveryCity(city)) {
    const { data: checks, error: checkError } = await outsideCoverage(supabase, [city])
    if (checkError) throw new Error('Category listings unavailable')
    ids = [...new Set((checks ?? []).map(row => row.business_id as string).filter(id => UUID.test(id)))]
  }
  const query = supabase
    .from('businesses')
    .select(`${PUBLIC_BUSINESS_COLUMNS}, business_images(image_url, position, verified, source), listing_checks(${CHECK_COLUMNS})`)
    .eq('category', category)
    .eq('status', 'approved')
    .eq('verified', true)
  const { data, error } = await (ids.length ? query.or(`city.eq."${city}",id.in.(${ids.join(',')})`) : query.eq('city', city)).order('name')
  if (error) throw new Error('Category listings unavailable')
  return (data ?? []) as Business[]
})

/** Returns the first verified Google Places image for a business card */
function getCardImage(biz: Business): string | null {
  if (biz.business_images && biz.business_images.length > 0) {
    const verified = biz.business_images
      .filter(img =>
        img.verified &&
        ['google_places', 'owner_upload', 'admin_verified'].includes(img.source ?? '')
      )
      .sort((a, b) => a.position - b.position)
    if (verified.length > 0) return verified[0].image_url
    const sorted = [...biz.business_images].sort((a, b) => a.position - b.position)
    if (sorted[0]?.image_url) return sorted[0].image_url
  }
  return biz.image_url ?? null
}

// ── Business card ─────────────────────────────────────────────────────────────
// Redesigned: image on top, bold name, category chip, rating (hidden if 0),
// contact details, View Details CTA. Lazy image loading. Mobile-safe layout.

function BusinessCard({ biz, city, cityCfg, catEmoji }: {
  biz: Business
  city: string
  cityCfg: { gradient: string; chip: string; emoji: string; tagline: string }
  catEmoji: string
}) {
  const image = getCardImage(biz)

  return (
    <div className="bg-white rounded-2xl border border-gray-200 hover:shadow-md hover:-translate-y-0.5 transition-all overflow-hidden">

      {/* ── Image or gradient placeholder (Fix #1) ── */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/9' }}>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={biz.name}
            loading="lazy"
            width={600}
            height={338}
            className="w-full h-full object-cover"
          />
        ) : (
          // Neutral gray placeholder — never use city gradient (avoids colored blocks)
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <span className="text-4xl opacity-25" role="img" aria-label={biz.category}>{catEmoji}</span>
          </div>
        )}
      </div>

      {/* ── Card body ── */}
      <div className="p-5">
        {/* Name + rating row */}
        <div className="flex items-start justify-between gap-2 flex-wrap mb-2">
          <h3 className="text-base font-bold text-gray-900 leading-snug flex-1 min-w-0">{biz.name}</h3>
          {/* Rating — only if present AND > 0 (null/0 both hidden) */}
          {biz.rating != null && biz.rating > 0 && (biz.review_count ?? 0) > 0 && (
            <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap">
              ★ {biz.rating.toFixed(1)}
            </span>
          )}
        </div>

        {biz.description && (
          <p className="text-sm text-gray-500 mb-3 line-clamp-2 leading-relaxed">
            {biz.description}
          </p>
        )}

        <ListingEvidence check={biz.listing_checks} />
        {/* Contact details */}
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-4">
          {biz.address && (
            <span className="flex items-center gap-1.5 text-xs text-gray-500 min-w-0">
              <span className="shrink-0">📍</span>
              <span className="truncate">{biz.address}</span>
            </span>
          )}
          {biz.phone && (
            <a
              href={`tel:${biz.phone}`}
              className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
            >
              <span>📞</span>
              <span>{biz.phone}</span>
            </a>
          )}
          {biz.website && (
            <a
              href={biz.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline min-w-0"
            >
              <span className="shrink-0">🌐</span>
              <span className="truncate">{biz.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
            </a>
          )}
        </div>
      </div>

      {/* ── Footer: city chip + CTA ── */}
      <div className="px-5 pb-5 pt-0 border-t border-gray-100 flex items-center justify-between">
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${cityCfg.chip}`}>
          {biz.city === city ? `${cityCfg.emoji} ${city}` : biz.city === 'Service area only' ? `Serves ${city}` : `Based in ${biz.city} · serves ${city}`}
        </span>
        <BusinessLink
          id={biz.id}
          city={city}
          className="text-xs font-bold px-3 py-1.5 rounded-lg transition hover:opacity-90"
          style={{ backgroundColor: '#f59e0b', color: '#1e3a5f' }}
        >
          View Details →
        </BusinessLink>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function CityLandingPage({ params }: PageProps) {
  const { city: citySlug, category: categorySlug } = await params

  const servicePage = servicePageFromSlugs(citySlug, categorySlug)
  if (servicePage) return <ServicePage {...servicePage} />

  const city     = CITY_MAP[citySlug]
  const target   = categoryRedirect(categorySlug, isLocalDiscoveryCity(city))
  if (city && target) permanentRedirect(`/${citySlug}/${target}`)
  const category = categoryFromSlug(categorySlug)

  if (!city || !category) notFound()

  const result = await getBusinesses(city, category).catch(() => null)
  const businesses = result ?? []
  const cfg           = CITY_CFG[city] ?? CITY_CFG['Mountain House']
  const catEmoji      = getCategoryEmoji(category)
  const county        = COUNTY_MAP[city] ?? 'San Joaquin County'
    const discoveryLinks = DISCOVERY_LINKS[`${citySlug}/${categorySlug}`] ?? []

  // Schema.org BreadcrumbList
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',  item: 'https://www.moholocal.com' },
      {
        '@type': 'ListItem', position: 2,
        name: city,
        item: `https://www.moholocal.com/${citySlug}`,
      },
      { '@type': 'ListItem', position: 3, name: category },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* ── Breadcrumb ── */}
        <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-blue-600 transition">Home</Link>
          <span>›</span>
          <Link href={`/${citySlug}`} className="hover:text-blue-600 transition">
            {cfg.emoji} {city}
          </Link>
          <span>›</span>
          <span className="text-gray-700 font-medium">{catEmoji} {category}</span>
        </nav>

        {/* ── Hero banner ── */}
        <div
          className="rounded-2xl p-8 mb-6 text-white"
          style={{ background: cfg.gradient }}
        >
          <div className="flex items-center gap-4">
            <div className="text-5xl">{catEmoji}</div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-1">
                {county} · Local Directory
              </p>
              <h1 className="text-3xl font-extrabold mb-1">
                {category} in {city}
              </h1>
              <p className="text-white/80 text-sm">
                {businesses.length > 0
                  ? `${businesses.length} listing${businesses.length === 1 ? '' : 's'} based in or serving ${city}, CA`
                  : result ? `No approved ${category.toLowerCase()} listings for ${city} yet` : 'Listing information temporarily unavailable'}
              </p>
            </div>
          </div>
        </div>

        {category === 'Home Services' && <Link href={`/${citySlug}#service-heading`} className="block bg-[#f6f3eb] border border-[#e8e3d7] rounded-xl p-5 mb-6 text-[#19352d] font-semibold">Find providers serving {city} — choose a specific job and see website-checked service areas →</Link>}
        {!result && <p role="status" className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-300">Listings could not load. <Link href={`/${citySlug}/${categorySlug}`} className="underline">Try again</Link> or <Link href={`/directory?city=${encodeURIComponent(city)}`} className="underline">open the directory</Link>.</p>}
        {/* ── SEO intro paragraph ── */}
        <p className="text-gray-600 text-sm leading-relaxed mb-8">
          {getIntroCopy(category, city, cfg, county)}
        </p>

        {/* ── Business list or empty state ── */}
        {!result ? null : businesses.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
            <div className="text-6xl mb-4">{catEmoji}</div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              No {category} listings yet in {city}
            </h2>
            <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">
              Know a great {category.toLowerCase()} business in {city}? Help your community by adding it — it&apos;s free!
            </p>
            <Link
              href="/submit-business"
              className="inline-block px-6 py-3 rounded-xl text-sm font-bold transition hover:opacity-90"
              style={{ backgroundColor: '#f59e0b', color: '#1e3a5f' }}
            >
              + Be the First to List Here
            </Link>
          </div>
        ) : (
          <>
            {/* Responsive grid: 1 col mobile → 2 sm → 3 lg (Fix #8, #10) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
              {businesses.map((biz) => (
                <BusinessCard key={biz.id} biz={biz} city={city} cityCfg={cfg} catEmoji={catEmoji} />
              ))}
            </div>

            {/* ── Local Guides ── */}
            {discoveryLinks.length > 0 && (
              <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6 mb-6">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                  Local Guides — {category} in {city}
                </p>
                <div className="flex flex-wrap gap-3">
                  {discoveryLinks.map((link) => (
                    <Link key={link.href} href={link.href}
                      className="bg-white rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:border-blue-300 hover:text-blue-700 transition">
                      {link.emoji} {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Submit CTA at bottom */}
            <div
              className="rounded-2xl p-6 text-center text-white"
              style={{ background: cfg.gradient }}
            >
              <p className="font-bold text-lg mb-1">Own a {category} business in {city}?</p>
              <p className="text-white/80 text-sm mb-4">
                Get listed on MoHoLocal — free for local businesses
              </p>
              <Link
                href="/submit-business"
                className="inline-block px-6 py-2.5 rounded-xl text-sm font-bold transition hover:opacity-90 bg-white"
                style={{ color: '#1e3a5f' }}
              >
                + Add Your Business
              </Link>
            </div>
          </>
        )}

        {/* ── Browse more ── */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Browse more in {city}</p>
          <div className="flex flex-wrap gap-2">
            {['Restaurants', 'Health & Wellness', 'Beauty & Spa', 'Home Services', 'Automotive', 'Pet Services', 'Real Estate', 'Education', 'Retail'].map((cat) => {
              if (cat === category) return null
              const CAT_SLUG: Record<string, string> = {
                'Restaurants':      'restaurants',
                'Health & Wellness':'health-wellness',
                'Beauty & Spa':     'beauty-spa',
                'Home Services':    'home-services',
                'Automotive':       'automotive',
                'Pet Services':     'pet-services',
                'Real Estate':      'real-estate',
                'Education':        'education',
                'Retail':           'retail',
              }
              const slug = CAT_SLUG[cat] ?? cat.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-').replace(/[^a-z0-9-]/g, '')
              return (
                <Link
                  key={cat}
                  href={`/${citySlug}/${slug}`}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-700 transition"
                >
                  {getCategoryEmoji(cat)} {cat}
                </Link>
              )
            })}
          </div>
        </div>

      </div>
    </>
  )
}
