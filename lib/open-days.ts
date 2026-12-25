import { openingHours } from './opening-hours'

export type OpenTime = 'Saturday' | 'Sunday' | 'late'
type HoursRow = { hours?: string | null }

/** True or false from the listed hours; null when they are missing or not plain enough to read. */
export function listsOpen(row: HoursRow, when: OpenTime): boolean | null {
  const open = openingHours(row.hours)
  if (open.length === 0) return null
  const real = open.filter(item => !(item.opens === '00:00' && item.closes === '00:00'))
  if (when !== 'late') return real.some(item => item.dayOfWeek.includes(when))
  return real.some(item => item.closes >= '22:00' || item.closes <= '06:00')
}

/** How many listings have readable hours, and how many of those are open then. */
export function openShare(rows: HoursRow[], when: OpenTime) {
  const known = rows.map(row => listsOpen(row, when)).filter(value => value !== null)
  return { open: known.filter(Boolean).length, known: known.length }
}
