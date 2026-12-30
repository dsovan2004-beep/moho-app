// Event dates always use the community's timezone, including on UTC Workers.
export const EVENT_TIME_ZONE = 'America/Los_Angeles'
const dateOnly = /^\d{4}-\d{2}-\d{2}$/
export function eventDateParts(value: string) {
  const d = new Date(dateOnly.test(value) ? `${value}T12:00:00-08:00` : value)
  const options = { timeZone: EVENT_TIME_ZONE } as const
  return {
    weekday: d.toLocaleDateString('en-US', { ...options, weekday: 'long' }),
    date: d.toLocaleDateString('en-US', { ...options, month: 'long', day: 'numeric', year: 'numeric' }),
    month: d.toLocaleDateString('en-US', { ...options, month: 'short' }).toUpperCase(),
    day: d.toLocaleDateString('en-US', { ...options, day: 'numeric' }),
    time: dateOnly.test(value) ? null : d.toLocaleTimeString('en-US', { ...options, hour: 'numeric', minute: '2-digit' }),
  }
}
// Beside its own date, "Book Buddies — December 28" only needs to say "Book Buddies".
export function eventCardTitle(event: {title: string; start_date: string}) {
  const [monthDay] = eventDateParts(event.start_date).date.split(',')
  const ending = ` — ${monthDay}`
  return event.title.endsWith(ending) ? event.title.slice(0, -ending.length).trim() || event.title : event.title
}
function localDay(value: string | Date) {
  if (typeof value === 'string' && dateOnly.test(value)) return value
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: EVENT_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(value))
  const get = (name: string) => parts.find(p => p.type === name)!.value
  return `${get('year')}-${get('month')}-${get('day')}`
}
export function isUpcomingEvent(event: {start_date: string; end_date?: string | null}, now = new Date()) {
  // Unknown end time: retain the event through its local calendar date.
  return event.end_date ? new Date(event.end_date).getTime() >= now.getTime() : localDay(event.start_date) >= localDay(now)
}
export function eventBucket(value: string, now = new Date()): 'today' | 'tomorrow' | 'this-weekend' | 'this-week' | 'upcoming' {
  const day = localDay(value)
  const delta = Math.round((Date.parse(day) - Date.parse(localDay(now))) / 86400000)
  if (delta === 0) return 'today'
  if (delta === 1) return 'tomorrow'
  const weekday = new Date(`${day}T12:00:00Z`).getUTCDay()
  const todayWeekday = new Date(`${localDay(now)}T12:00:00Z`).getUTCDay()
  const daysUntilSunday = (7 - todayWeekday) % 7
  if (delta >= 2 && delta <= daysUntilSunday && (weekday === 0 || weekday === 6)) return 'this-weekend'
  if (delta >= 2 && delta < 7) return 'this-week'
  return 'upcoming'
}

// A card must distinguish a short visit from an evening or overnight program.
export function eventTimeRange(event: {start_date: string; end_date?: string | null}) {
  const start = eventDateParts(event.start_date)
  if (!start.time) return 'Time not listed'
  if (!event.end_date || new Date(event.end_date) < new Date(event.start_date)) return `${start.time} Pacific Time`
  const end = eventDateParts(event.end_date)
  if (!end.time) return `${start.time} Pacific Time`
  return localDay(event.start_date) === localDay(event.end_date)
    ? `${start.time} – ${end.time} Pacific Time`
    : `${start.time} – ${end.date}, ${end.time} Pacific Time`
}

// Today, and a typed day and time, in the community's timezone rather than UTC or the device's.
export function pacificToday(now = new Date()) { return localDay(now) }
export function pacificInstant(date: string, time: string): string | null {
  if (!dateOnly.test(date) || !/^\d{2}:\d{2}$/.test(time)) return null
  const wall = Date.parse(`${date}T${time}:00Z`)
  if (Number.isNaN(wall)) return null
  for (const hours of [8, 7]) {
    const instant = new Date(wall + hours * 3600000)
    const clock = instant.toLocaleTimeString('en-GB', { timeZone: EVENT_TIME_ZONE, hour: '2-digit', minute: '2-digit' })
    if (localDay(instant) === date && clock === time) return instant.toISOString()
  }
  return null
}
