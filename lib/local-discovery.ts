import { RELAUNCH_CITY_NAMES } from './cities'

export function isLocalDiscoveryCity(city: unknown): boolean {
  return typeof city === 'string' && RELAUNCH_CITY_NAMES.some(name => name === city)
}

// Match the directory/sitemap boundary, using stored location and checked coverage.
// A requested city, ZIP, nearby wording or office outside the region is not coverage.
export function isLocalDiscoveryBusiness(city: unknown, checks: unknown): boolean {
  if (isLocalDiscoveryCity(city)) return true
  const rows = Array.isArray(checks) ? checks : checks ? [checks] : []
  return rows.some(check => check && typeof check === 'object'
    && Array.isArray(check.service_areas)
    && check.service_areas.some(isLocalDiscoveryCity))
}
