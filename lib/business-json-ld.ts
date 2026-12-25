import type {Business} from './supabase'
import {latestCheck} from './business-discovery'
import {isLocalDiscoveryCity} from './local-discovery'
import {openingHours} from './opening-hours'

const TYPE_BY_CATEGORY: Record<string, string> = {
  Restaurants: 'Restaurant',
  Automotive: 'AutomotiveBusiness',
  'Beauty & Spa': 'HealthAndBeautyBusiness',
  'Home Services': 'HomeAndConstructionBusiness',
  Retail: 'Store',
}
const TYPE_BY_TAG: Record<string, string> = {
  plumbing: 'Plumber', 'electrical services': 'Electrician', 'heating and air conditioning': 'HVACBusiness',
  'roof repair': 'RoofingContractor', moving: 'MovingCompany', painting: 'HousePainter', locksmith: 'Locksmith',
  'auto repair': 'AutoRepair', 'hair salon': 'HairSalon', 'nail salon': 'NailSalon', dentist: 'Dentist',
  daycare: 'ChildCare', preschool: 'Preschool', bakery: 'Bakery',
  lawyer: 'Attorney', insurance: 'InsuranceAgency', 'tax preparation': 'AccountingService', accountant: 'AccountingService',
  florist: 'Florist', tattoo: 'TattooParlor', gym: 'ExerciseGym', 'funeral home': 'LocalBusiness',
}

// A precise type only when the checked services point to exactly one; otherwise the category's.
function businessType(biz: Business) {
  const precise = [...new Set((latestCheck(biz.listing_checks)?.service_tags ?? []).flatMap(tag => TYPE_BY_TAG[tag] ?? []))]
  return precise.length === 1 ? precise[0] : TYPE_BY_CATEGORY[biz.category] ?? 'LocalBusiness'
}

// Stored addresses often repeat the city, state and ZIP; each belongs in its own field.
function postalAddress({address, city}: Business) {
  const place = city === 'Service area only' ? '' : city?.trim() ?? ''
  let street = address?.trim() ?? ''
  let zip = ''
  const tail = place && street.match(/^(?:(.*?),?\s*)?,?\s*CA(?:\s+(\d{5}(?:-\d{4})?))?$/i)
  const before = tail ? tail[1]?.trim() ?? '' : ''
  if (tail && before.toLowerCase().endsWith(place.toLowerCase())) {
    const rest = before.slice(0, -place.length)
    if (!rest || /[,\s]$/.test(rest)) {
      street = rest.replace(/[,\s]+$/, '')
      zip = tail[2] ?? ''
    }
  }
  if (!street && !place) return null
  return {
    '@type': 'PostalAddress',
    ...(street && {streetAddress: street}),
    ...(place && {addressLocality: place}),
    addressRegion: 'CA',
    ...(zip && {postalCode: zip}),
    addressCountry: 'US',
  }
}

// Coverage comes only from stored checks; office location is not travel coverage.
export function buildBusinessJsonLd(biz: Business) {
  const rows = Array.isArray(biz.listing_checks) ? biz.listing_checks : biz.listing_checks ? [biz.listing_checks] : []
  const areas = [...new Set(rows.flatMap(check => Array.isArray(check.service_areas) ? check.service_areas.filter(isLocalDiscoveryCity) : []))]
  const page = `https://www.moholocal.com/business/${biz.id}`
  const address = postalAddress(biz)
  const hours = openingHours(biz.hours)
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': businessType(biz),
    '@id': `${page}#business`,
    mainEntityOfPage: page,
    name: biz.name,
    ...(biz.description && { description: biz.description }),
    ...(biz.image_url && { image: biz.image_url }),
    ...(biz.phone && { telephone: biz.phone }),
    ...(biz.website && { url: biz.website }),
    ...(address && {address}),
    ...(hours.length ? {openingHoursSpecification: hours} : {}),
    ...(areas.length ? {areaServed: areas.map(name => ({'@type':'City',name}))} : {}),
  }
  if (biz.rating && biz.review_count && biz.review_count > 0) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: biz.rating.toFixed(1),
      reviewCount: biz.review_count,
      bestRating: '5',
      worstRating: '1',
    }
  }
  return schema
}
