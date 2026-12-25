import { CITIES, RELAUNCH_CITY_NAMES } from './cities'

// Pictures shown when a link is shared. Built by scripts/make-share-images.py with the credit on each one.
export function shareImage(city?: unknown) {
  const own = CITIES.find(item => item.name === city && RELAUNCH_CITY_NAMES.some(name => name === city))
  return {
    url: `https://www.moholocal.com/images/share/${own?.slug ?? 'four-cities'}.jpg`,
    width: 1200,
    height: 630,
    alt: own ? `MoHoLocal: local help in ${own.name}` : 'MoHoLocal: find local help in Mountain House, Tracy, Lathrop and Manteca',
  }
}
