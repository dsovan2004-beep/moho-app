import type { Event } from './supabase'
import { EVENT_TIME_ZONE, isUpcomingEvent } from './event-dates'

// Google shows the clock time as written, so give Pacific time with its offset, not UTC.
export function pacificIso(value: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: EVENT_TIME_ZONE, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })
    .formatToParts(date).map(part => [part.type, part.value]))
  const local = `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}`
  const hours = Math.round((Date.parse(`${local}Z`) - date.getTime()) / 3600000)
  return `${local}${hours < 0 ? '-' : '+'}${String(Math.abs(hours)).padStart(2, '0')}:00`
}

type EventFacts = Pick<Event, 'id' | 'title' | 'description' | 'city' | 'location' | 'start_date' | 'end_date' | 'image_url'>

// Only what the page itself shows. Null when a date or street address is missing, or the event is over.
export function buildEventJsonLd(event: EventFacts, now = new Date()) {
  const startDate = pacificIso(event.start_date)
  if (!startDate || !isUpcomingEvent(event, now)) return null
  const segments = (event.location ?? '').split(',').map(part => part.trim()).filter(Boolean)
  const street = segments.findIndex(part => /^\d+[A-Za-z]?\s+\S/.test(part))
  if (street < 0 || !segments.slice(street + 1).some(part => part.toLowerCase() === event.city.toLowerCase())) return null
  const endDate = event.end_date && Date.parse(event.end_date) >= Date.parse(event.start_date) ? pacificIso(event.end_date) : null
  const url = `https://www.moholocal.com/events/${event.id}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    '@id': `${url}#event`,
    name: event.title,
    url,
    startDate,
    ...(endDate ? { endDate } : {}),
    ...(event.description ? { description: event.description } : {}),
    ...(event.image_url ? { image: event.image_url } : {}),
    location: {
      '@type': 'Place',
      name: segments.slice(0, street).join(', ') || segments[street],
      address: { '@type': 'PostalAddress', streetAddress: segments[street], addressLocality: event.city, addressRegion: 'CA', addressCountry: 'US' },
    },
  }
}
