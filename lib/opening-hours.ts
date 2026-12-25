import { listingHours } from './listing-hours'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const DAY = '(mon|tue|wed|thu|fri|sat|sun)'
const TIME = '(\\d{1,2})(?::([0-5]\\d))?\\s*(am|pm)'
const RANGE = `${TIME}\\s*[-–]\\s*${TIME}`
const LINE = new RegExp(`^${DAY}(?:\\s*[-–]\\s*${DAY})?\\s+(closed|${RANGE}(?:\\s+and\\s+${RANGE})?)$`, 'i')

// Opening times in words LINE can't read, such as "Open nonstop from Mon 5am to Fri 9pm" or
// "Sat open 24 hours". Appointment and seasonal lines ("Jan 30 to Apr 15: ...") are extras.
const STATES_TIMES = new RegExp(`${TIME}|24 hours|nonstop`, 'i')
const EXTRA = /appointment|^(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? \d/i

function daysNamed(line: string) {
  const words = (line.toLowerCase().match(/[a-z]+/g) ?? []).map(word => word.replace(/s$/, '')).filter(word => word.length > 2)
  return DAYS.filter(name => words.some(word => name.toLowerCase().startsWith(word)))
}

export type OpeningHours = { '@type': 'OpeningHoursSpecification'; dayOfWeek: string[]; opens: string; closes: string }

const clock = (hour: string, minute = '00', half: string) => {
  const h = Number(hour)
  return h >= 1 && h <= 12 ? `${String(h % 12 + (half.toLowerCase() === 'pm' ? 12 : 0)).padStart(2, '0')}:${minute}` : null
}

/**
 * Regular hours for search engines. Only lines that state plain days and times are used, such as
 * "Mon-Fri 9am-5pm" or "Sun closed". Appointments, office-only hours and "Says it is open 24 hours"
 * have conditions this format cannot carry, so they stay on the page only. A day left out reads as
 * closed, so nothing is returned if a skipped line gives times for a day no other line covers, or
 * if two lines disagree about a day.
 */
export function openingHours(hours?: string | null): OpeningHours[] {
  const seen = new Set<string>()
  const skipped = new Set<string>()
  const result: OpeningHours[] = []
  for (const line of listingHours(hours)) {
    const match = line.trim().replace(/\bmidnight\b/gi, '12am').match(LINE)
    if (!match) {
      if (STATES_TIMES.test(line) && !EXTRA.test(line.trim())) daysNamed(line).forEach(day => skipped.add(day))
      continue
    }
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
      if (!opens || !closes) return []
      // Google takes hours past midnight as one entry whose closing time is the earlier one.
      // A close after 6am, or before a second shift, is more likely a mistake.
      const lateNight = closes < opens && closes <= '06:00' && !(at === 4 && match[10])
      if (closes <= opens && !lateNight) return []
      result.push({ '@type': 'OpeningHoursSpecification', dayOfWeek, opens, closes })
    }
  }
  return [...skipped].some(day => !seen.has(day)) ? [] : result
}
