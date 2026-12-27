import { SERVICE_PAGES, type ServiceChoice } from './service-pages'

// The same groups, in the same words, on the directory and on every city page.
export const SERVICE_GROUPS = [
  { category: 'Home Services', label: 'Home & yard', description: 'Cleaning, repairs & outdoor help' },
  { category: 'Pet Services', label: 'Pet care', description: 'Sitting, vets, grooming & training' },
  { category: 'Automotive', label: 'Car care', description: 'Repairs, smog checks, towing & rides' },
  { category: 'Education', label: 'Children & learning', description: 'Babysitters, daycare, tutors & driving schools' },
  { category: 'Health & Wellness', label: 'Health & care', description: 'Dentists, eye doctors, counseling & senior care' },
  { category: 'Beauty & Spa', label: 'Hair & beauty', description: 'Haircuts, barbers, nails & facials' },
  { category: 'Restaurants', label: 'Food for events', description: 'Caterers and bakeries' },
  { category: 'Retail', label: 'Professionals & parties', description: 'Lawyers, insurance, taxes & party rentals' },
] as const

// Groups for one city, each with only the services it has. Anything outside the
// named groups gets its own at the end, so no service page loses its link.
export function groupServices(items: readonly ServiceChoice[] = SERVICE_PAGES) {
  const named = new Set<string>(SERVICE_GROUPS.map(group => group.category))
  const others = [...new Set(items.map(item => item.category).filter(category => !named.has(category)))]
  return [...SERVICE_GROUPS, ...others.map(category => ({ category, label: category, description: '' }))]
    .map(group => ({ ...group, items: items.filter(item => item.category === group.category) }))
    .filter(group => group.items.length > 0)
}

// Shown before the groups on a city page: the needs neighbors ask about most.
export const EVERYDAY_NEEDS = ['house-cleaning', 'handyman', 'plumbing', 'heating-air-conditioning', 'landscaping', 'auto-repair', 'haircuts', 'dentists', 'babysitting', 'pet-sitting']
