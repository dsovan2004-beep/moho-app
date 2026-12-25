import { RELAUNCH_CITY_NAMES } from './cities'

// Item reports share the pet reports' moderated intake, expiry, renewal and private messages.
// The title prefix, written only by the item form, is what tells an item from a pet: the
// database has no item type, so every reader of lost_and_found must check isItemReport.
export const ITEM_PREFIX = 'Lost & found item: '

export const ITEM_KINDS = [
  { key: 'wallet', label: 'Wallet or purse', emoji: '👛' },
  { key: 'phone', label: 'Phone or device', emoji: '📱' },
  { key: 'keys', label: 'Keys', emoji: '🔑' },
  { key: 'package', label: 'Package or mail', emoji: '📦' },
  { key: 'card', label: 'ID or card', emoji: '🪪' },
  { key: 'bag', label: 'Bag or backpack', emoji: '🎒' },
  { key: 'jewelry', label: 'Jewelry or watch', emoji: '💍' },
  { key: 'glasses', label: 'Glasses', emoji: '👓' },
  { key: 'other', label: 'Something else', emoji: '🔎' },
] as const
export type ItemStatus = 'lost' | 'found'

export const ITEM_STATUS_LABEL: Record<string, string> = { lost: 'Lost', found: 'Found', reunited: 'Returned' }

export function isItemReport(report: { title?: string | null }) {
  return report.title?.startsWith(ITEM_PREFIX) ?? false
}

export function itemCity(value: unknown) {
  return RELAUNCH_CITY_NAMES.find(name => name === value) ?? null
}
export function itemPath(city?: string | null, status?: string | null) {
  const params = new URLSearchParams()
  if (city) params.set('city', city)
  if (status) params.set('status', status)
  return `/lost-items${params.size ? `?${params}` : ''}`
}

export interface ItemDraft { kind: string; label: string; where: string; date: string; details: string }

// Saved as plain text so a reviewer reads exactly what will be published.
export function itemReport(draft: ItemDraft) {
  const kind = ITEM_KINDS.find(item => item.key === draft.kind) ?? ITEM_KINDS[ITEM_KINDS.length - 1]
  const oneLine = (value: string) => value.trim().replace(/\s+/g, ' ')
  return {
    title: `${ITEM_PREFIX}${kind.label} - ${oneLine(draft.label)}`,
    description: [`Where: ${oneLine(draft.where)}`, `Date: ${draft.date}`, draft.details.trim()].filter(Boolean).join('\n'),
  }
}

export function readItem(report: { title?: string | null; description?: string | null }) {
  const title = (report.title ?? '').slice(ITEM_PREFIX.length)
  const kind = ITEM_KINDS.find(item => title.startsWith(`${item.label} - `))
  const saved = /^Where: (.*)\nDate: (\d{4}-\d{2}-\d{2})(?:\n([\s\S]*))?$/.exec(report.description ?? '')
  return {
    kind: kind?.label ?? 'Item',
    emoji: kind?.emoji ?? '🔎',
    name: kind ? title.slice(kind.label.length + 3) : title,
    where: saved?.[1] ?? '',
    date: saved?.[2] ?? '',
    details: saved ? saved[3] ?? '' : report.description ?? '',
  }
}

export function itemDate(value: string) {
  const time = Date.parse(`${value}T12:00:00Z`)
  return Number.isFinite(time) ? new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(time) : ''
}

const NOT_A_STREET = '(?!(?:on|at|near|in|by|from|the|and|with|of|to|min|mins|minutes?|hours?|miles?|blocks?|feet)\\b)'
const HOUSE_NUMBER = new RegExp(`\\b\\d{1,5}\\s+(?:${NOT_A_STREET}[a-z0-9'.]+\\s+){1,3}(?:st|street|ave|avenue|rd|road|dr|drive|ln|lane|ct|court|blvd|boulevard|way|pl|place|cir|circle|ter|terrace|pkwy|parkway|loop)\\b`, 'i')
const DATES = /\b(?:20\d\d-\d{1,2}-\d{1,2}|\d{1,2}[-/.]\d{1,2}[-/.](?:20)?\d\d)\b/g

// A first check only: every report is still read by a person before it is published.
export function privateDetail(value: string): string | null {
  const text = value.replace(DATES, ' ')
  if (/\S@\S+\.\S/.test(text)) return 'Please take out the email address. People can message you privately here.'
  if (/:\/\/|www\./i.test(text)) return 'Please take out the web link.'
  if (/(?:\d[\s().-]*){6}/.test(text)) return 'Please take out the long number. Phone, card, ID and tracking numbers should stay private.'
  if (/\b(?:ending|ends|last (?:4|four)|pin|passcode|password|code)\b\D{0,14}\d{3}/i.test(text)) return 'Please take out card digits and codes. They should stay private.'
  if (HOUSE_NUMBER.test(text)) return 'Please take out the house number. A street, park or store name is enough.'
  return null
}

export function itemDraftProblem(draft: ItemDraft, today: string): string | null {
  if (!ITEM_KINDS.some(item => item.key === draft.kind)) return 'Choose what kind of item it is.'
  if (draft.label.trim().length < 3) return 'Add a few words about the item.'
  if (draft.where.trim().length < 3) return 'Add the area or a nearby public place.'
  if (!itemDate(draft.date) || draft.date > today) return 'Choose the date. It can’t be in the future.'
  for (const text of [draft.label, draft.where, draft.details]) {
    const problem = privateDetail(text)
    if (problem) return problem
  }
  return null
}
