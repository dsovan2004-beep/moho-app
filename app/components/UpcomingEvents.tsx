import Link from 'next/link'
import { eventCardTitle, eventDateParts, isUpcomingEvent } from '@/lib/event-dates'
import { getSupabaseClient, type Event } from '@/lib/supabase'

const SHOWN = 5

// The next few dates in one city. Shows nothing when there are none, or when they cannot be read.
export default async function UpcomingEvents({ city }: { city: string }) {
  const now = new Date()
  // Events already under way can have started earlier, so read back a little and filter below.
  const { data } = await getSupabaseClient().from('events').select('id,title,location,start_date,end_date')
    .eq('status', 'approved').eq('city', city).gte('start_date', new Date(now.getTime() - 14 * 86400000).toISOString()).order('start_date').limit(100)
  const upcoming = ((data ?? []) as Pick<Event, 'id' | 'title' | 'location' | 'start_date' | 'end_date'>[]).filter(event => isUpcomingEvent(event, now))
  if (upcoming.length === 0) return null
  return <section className="mt-10" aria-labelledby="events-heading">
    <h2 id="events-heading" className="text-2xl font-bold text-slate-900">Coming up in {city}</h2>
    <ul className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white px-4">{upcoming.slice(0, SHOWN).map(event => {
      const date = eventDateParts(event.start_date)
      return <li key={event.id}><Link href={`/events/${event.id}`} className="flex min-h-11 items-start gap-4 py-3 text-sm hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
        <span className="w-14 shrink-0 font-bold text-[#19352d]">{date.month} {date.day}</span>
        <span className="min-w-0"><span className="block break-words font-semibold text-slate-900">{eventCardTitle(event)}</span><span className="block text-slate-600">{[date.time, event.location?.split(',')[0]].filter(Boolean).join(' · ')}</span></span>
      </Link></li>
    })}</ul>
    <Link href={`/events?${new URLSearchParams({ city })}`} className="mt-3 inline-flex min-h-11 items-center font-semibold text-[#19352d] underline underline-offset-4">All {city} events{upcoming.length > SHOWN ? ` (${upcoming.length})` : ''} →</Link>
  </section>
}
