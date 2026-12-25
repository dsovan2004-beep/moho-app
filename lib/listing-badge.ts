import { businessShareUrl } from './share-links'

export type BadgeStyle = 'dark' | 'light'

// The badge says only that the business is listed. Never add "best", "top", "trusted", "verified" or a rating.
export const BADGE_TEXT = 'Listed on MoHoLocal'

export const BADGE_STYLES: Record<BadgeStyle, { label: string; image: string; background: string; border: string; text: string; accent: string }> = {
  dark: { label: 'Dark', image: '/images/badge/listed-on-moholocal-dark.png', background: '#18324f', border: '#18324f', text: '#ffffff', accent: '#f59e0b' },
  light: { label: 'Light', image: '/images/badge/listed-on-moholocal-light.png', background: '#ffffff', border: '#94a3b8', text: '#18324f', accent: '#b45309' },
}

// Self-contained on purpose: no script, image or font from us, so showing the badge on
// someone's website sends MoHoLocal nothing about their visitors.
// rel="nofollow" because Google treats widely distributed footer and widget links as link spam:
// https://developers.google.com/search/docs/essentials/spam-policies#link-spam
export function badgeCode(id: unknown, style: BadgeStyle): string | null {
  const url = businessShareUrl(id)
  if (!url) return null
  const c = BADGE_STYLES[style]
  return `<a href="${url}" rel="nofollow" style="display:inline-block;padding:10px 16px;border:1px solid ${c.border};border-radius:10px;background:${c.background};color:${c.text};font:600 15px/1.3 Arial,Helvetica,sans-serif;text-decoration:none;white-space:nowrap">Listed on <strong style="font-weight:800;color:${c.text}">MoHo<span style="color:${c.accent}">Local</span></strong></a>`
}
