// Icon and soft background for listings without a photo. Classes are written out in full for Tailwind.
const LOOKS: Record<string, { emoji: string; tint: string }> = {
  'Restaurants': { emoji: '🍽️', tint: 'bg-orange-50' },
  'Health & Wellness': { emoji: '🏥', tint: 'bg-sky-50' },
  'Home Services': { emoji: '🔧', tint: 'bg-[#f0f4ec]' },
  'Pet Services': { emoji: '🐾', tint: 'bg-amber-50' },
  'Beauty & Spa': { emoji: '💇', tint: 'bg-rose-50' },
  'Automotive': { emoji: '🚗', tint: 'bg-blue-50' },
  'Education': { emoji: '🏫', tint: 'bg-violet-50' },
  'Real Estate': { emoji: '🏠', tint: 'bg-teal-50' },
  'Retail': { emoji: '🛍️', tint: 'bg-fuchsia-50' },
}

export function categoryLook(category: string) {
  return LOOKS[category] ?? { emoji: '🏢', tint: 'bg-slate-100' }
}
