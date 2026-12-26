import { CITIES, RELAUNCH_CITY_NAMES } from './cities'

export type NavSection = 'directory' | 'ask' | 'explore' | 'events' | 'community' | 'business' | null

const SECTIONS: Record<string, NavSection> = {
  directory: 'directory', business: 'directory', shortlists: 'directory', 'claim-listing': 'directory', 'report-listing': 'directory',
  ask: 'ask',
  discover: 'explore', classes: 'explore', best: 'explore', 'local-numbers': 'explore',
  events: 'events',
  community: 'community', activity: 'community', 'lost-and-found': 'community', 'post-lost-found': 'community', 'lost-items': 'community', 'new-resident': 'community', 'free-help': 'community', 'school-kids': 'community', messages: 'community',
  'for-business': 'business', 'submit-business': 'business', 'suggest-business': 'business', 'listing-badge': 'business',
}

const cityOf = (name: string) => CITIES.find(city => city.name === name)

// The menu item a page belongs to. Account and policy pages belong to none.
export function navSection(pathname: string): NavSection {
  const first = pathname.split('/')[1] ?? ''
  if (CITIES.some(city => city.slug === first)) return 'directory'
  if (first.startsWith('best-')) return 'explore'
  return SECTIONS[first] ?? null
}

// Pages that show the city in ?city=, plus forms that would lose what was typed if we moved away.
const KEEPS_PAGE = new Set(['/', '/directory', '/ask', '/discover', '/classes', '/free-help', '/school-kids', '/events', '/community', '/activity',
  '/lost-and-found', '/lost-items', '/lost-items/post', '/submit', '/submit-business', '/suggest-business', '/post-lost-found', '/share-pet-report', '/login', '/register', '/profile'])

// Where the city picker leads from a page without its own city handling: always somewhere that shows the city.
export function cityDestination(name: string, pathname: string, search = '') {
  const slug = cityOf(name)?.slug ?? 'mountain-house'
  if (pathname.startsWith('/new-resident')) return `/new-resident/${slug}`
  if (KEEPS_PAGE.has(pathname) || pathname.startsWith('/business/')) {
    const params = new URLSearchParams(search)
    params.set('city', name)
    return `${pathname}?${params}`
  }
  return `/${slug}`
}

// City services sit inside the new resident guide. A test keeps this in step with lib/city-help.ts, which is too big for the menu.
export const CITY_HELP_SLUGS = ['mountain-house', 'tracy', 'manteca']
export function cityHelpLink(name: string) {
  const slug = cityOf(name)?.slug
  return slug && CITY_HELP_SLUGS.includes(slug) ? { href: `/new-resident/${slug}#city-help`, label: 'City Services', emoji: '🏛️' } : null
}

export function communityLinks(name: string) {
  const query = new URLSearchParams({ city: name })
  const guide = RELAUNCH_CITY_NAMES.some(city => city === name) ? `/new-resident/${cityOf(name)!.slug}` : '/new-resident'
  return [
    { href: `/community?${query}`, label: 'Community Board', emoji: '💬' },
    { href: `/activity?${query}`, label: 'Activity Feed', emoji: '📋' },
    { href: `/lost-and-found?${query}`, label: 'Lost & Found Pets', emoji: '🐾' },
    { href: guide, label: 'New Resident Guide', emoji: '🏡' },
    { href: `/free-help?${query}`, label: 'Free Help', emoji: '🤝' },
    { href: `/school-kids?${query}`, label: 'School & Kids', emoji: '🎒' },
    { href: `/lost-items?${query}`, label: 'Lost & Found Items', emoji: '🔑' },
  ]
}

// Desktop menu items that the phone row has no room for.
export function phoneMoreLinks(name: string) {
  const query = new URLSearchParams({ city: name })
  const links = communityLinks(name)
  const cityHelp = cityHelpLink(name)
  return [
    { href: `/ask?${query}`, label: 'Ask MoHo', emoji: '✨' },
    ...(cityHelp ? [cityHelp] : []),
    links[4],
    links[5],
    links[6],
    links[3],
    links[0],
    links[1],
    { href: `/classes?${query}`, label: 'Classes', emoji: '📚' },
    { href: '/for-business', label: 'For Business', emoji: '🏪' },
  ]
}
