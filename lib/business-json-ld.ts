import type {Business} from './supabase'
import {isLocalDiscoveryCity} from './local-discovery'

// Coverage comes only from stored checks; office location is not travel coverage.
export function buildBusinessJsonLd(biz: Business) {
  const rows = Array.isArray(biz.listing_checks) ? biz.listing_checks : biz.listing_checks ? [biz.listing_checks] : []
  const areas = [...new Set(rows.flatMap(check => Array.isArray(check.service_areas) ? check.service_areas.filter(isLocalDiscoveryCity) : []))]
  const isRestaurant = biz.category?.toLowerCase().includes('restaurant')
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': isRestaurant ? 'Restaurant' : 'LocalBusiness',
    name: biz.name,
    ...(biz.description && { description: biz.description }),
    ...(biz.image_url && { image: biz.image_url }),
    ...(biz.phone && { telephone: biz.phone }),
    ...(biz.website && { url: biz.website }),
    ...((biz.address?.trim() || (biz.city?.trim() && biz.city !== 'Service area only')) ? { address: {
      '@type': 'PostalAddress',
      ...(biz.address && { streetAddress: biz.address }),
      ...(biz.city !== 'Service area only' && {addressLocality: biz.city}),
      addressRegion: 'CA',
      addressCountry: 'US',
    } } : {}),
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
  if (biz.category) {
    schema.additionalType = biz.category
  }
  return schema
}

