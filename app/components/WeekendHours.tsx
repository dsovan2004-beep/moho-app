import BusinessLink from '@/app/components/BusinessLink'
import { listsOpen, type OpenTime } from '@/lib/open-days'
import type { Business } from '@/lib/supabase'

const LABELS: Record<OpenTime, string> = { Saturday: 'Saturday', Sunday: 'Sunday', late: '10 PM or later' }

// Who lists weekend (or late) hours, from the hours shown on their cards. Never says "open now".
export default function WeekendHours({ places, city, service, times = ['Saturday', 'Sunday'] }: { places: Business[]; city: string; service?: string; times?: OpenTime[] }) {
  const groups = times.map(time => ({ time, open: places.filter(biz => listsOpen(biz, time)) })).filter(group => group.open.length > 0)
  if (places.length < 3 || groups.length === 0) return null
  return <section aria-labelledby="weekend-heading" className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
    <h2 id="weekend-heading" className="text-xl font-bold text-slate-900">{times.includes('late') ? 'Open weekends or late' : 'Open on weekends'}</h2>
    <div className="mt-2 divide-y divide-slate-100">{groups.map(({ time, open }) => <details key={time} open={open.length <= 6}>
      <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold text-slate-900">{LABELS[time]} ({open.length})</summary>
      <div className="flex flex-wrap gap-x-4 text-sm">{open.map(biz => <BusinessLink key={biz.id} id={biz.id} city={city} service={service} className="inline-flex min-h-11 items-center text-[#19352d] underline underline-offset-4">{biz.name}</BusinessLink>)}</div>
    </details>)}</div>
    <p className="mt-1 text-sm text-slate-600">From the hours each listing shows. Others may be open too, so check before you go.</p>
  </section>
}
