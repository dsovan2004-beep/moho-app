import type { Business } from './supabase'

function clip(text: string, max: number) {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), max / 2)).replace(/[\s,;:.–—-]+$/, '')}…`
}

type Fields = Pick<Business, 'name' | 'category' | 'city' | 'description' | 'address' | 'phone' | 'website' | 'hours'>

// Titles promise only details the listing actually has.
export function businessTitle(biz: Fields) {
  const mobile = biz.city === 'Service area only'
  const place = mobile || biz.name.toLowerCase().includes(biz.city.toLowerCase()) ? '' : ` in ${biz.city}, CA`
  const facts = [
    biz.address?.trim() && !mobile && 'Address',
    biz.phone?.trim() && 'Phone',
    biz.hours?.trim() && 'Hours',
    biz.website?.trim() && 'Website',
  ].filter((item): item is string => Boolean(item)).slice(0, 3)
  const detail = facts.length > 1 ? `${facts.slice(0, -1).join(', ')} & ${facts[facts.length - 1]}` : facts[0] ?? biz.category
  return `${biz.name}${place}: ${detail} | MoHoLocal`
}

export function businessDescription(biz: Fields) {
  const mobile = biz.city === 'Service area only'
  const address = mobile ? '' : biz.address?.trim() ?? ''
  const about = biz.description?.trim()
  const lead = address ? `${address}${address.toLowerCase().includes(biz.city.toLowerCase()) ? '' : `, ${biz.city}, CA`}. ` : ''
  return clip(`${lead}${about || `${biz.category} ${mobile ? 'serving local cities' : `in ${biz.city}, CA`}. See contact details on MoHoLocal.`}`, 160)
}
