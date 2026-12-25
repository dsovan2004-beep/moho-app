import { listingHours } from './listing-hours'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const DAY = '(mon|tue|wed|thu|fri|sat|sun)'
const TIME = '(\\d{1,2})(?::([0-5]\\d))?\\s*(am|pm)'
const RANGE = `${TIME}\\s*[-–]\\s*${TIME}`
const LINE = new RegExp(`^${DAY}(?:\\s*[-–]\\s*${DAY})?\\s+(closed|${RANGE}(?:\\s+and\\s+${RANGE})?)$`, 'i')

export type OpeningHours = { '@type': 'OpeningHoursSpecification'; dayOfWeek: string[]; opens: string; closes: string }

const clock = (hour: string, minute = '00', half: string) => {
  const h = Number(hour)
  return h >= 1 && h <= 12 ? `${String(h % 12 + (half.toLowerCase() === 'pm' ? 12 : 0)).padStart(2, '0')}:${minute}` : null
}

/**
 * Regular hours for search engines. Only lines that state plain days and times are used, such as
 * "Mon-Fri 9am-5pm" or "Sun closed". Appointments, office-only hours and "Says it is open 24 hours"
 * have conditions this format cannot carry, so they stay on the page only. If two lines disagree
 * about a day, nothing is returned.
 */
export function openingHours(hours?: string | null): OpeningHours[] {
  const seen = new Set<string>()
  const result: OpeningHours[] = []
  for (const line of listingHours(hours)) {
    const match = line.trim().match(LINE)
    if (!match) continue
    const index = (day: string) => DAYS.findIndex(name => name.toLowerCase().startsWith(day.toLowerCase()))
    const from = index(match[1])
    const to = match[2] ? index(match[2]) : from
    if (to < from) return []
    const dayOfWeek = DAYS.slice(from, to + 1)
    if (dayOfWeek.some(day => seen.has(day))) return []
    dayOfWeek.forEach(day => seen.add(day))
    if (match[3].toLowerCase() === 'closed') {
      // Google reads midnight to midnight as closed all day.
      result.push({ '@type': 'OpeningHoursSpecification', dayOfWeek, opens: '00:00', closes: '00:00' })
      continue
    }
    for (const at of [4, 10]) {
      if (!match[at]) continue
      const opens = clock(match[at], match[at + 1], match[at + 2])
      const closes = clock(match[at + 3], match[at + 4], match[at + 5])
      if (!opens || !closes || closes <= opens) return []
      result.push({ '@type': 'OpeningHoursSpecification', dayOfWeek, opens, closes })
    }
  }
  return result
}
