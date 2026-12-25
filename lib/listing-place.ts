// Where a listing is based, in one line. Location never implies travel coverage.
export function listingPlace({ city, address }: { city: string; address?: string | null }) {
  if (city === 'Service area only') return 'Office location not listed'
  const street = address?.trim()
  if (!street) return `Based in ${city}`
  return street.toLowerCase().includes(city.toLowerCase()) ? street : `${street}, ${city}`
}
