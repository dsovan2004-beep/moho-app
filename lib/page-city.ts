// The city a page is about when its address does not say, such as a business link opened from Facebook.
let current: string | null = null
const listeners = new Set<() => void>()

export function setPageCity(city: string | null) {
  if (city === current) return
  current = city
  listeners.forEach(listener => listener())
}
export function getPageCity() { return current }
export function subscribePageCity(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}
