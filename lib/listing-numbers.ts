import {DIRECTORY_EVENTS} from './directory-metrics'
export type ListingNumbers={start_day_7:string;start_day_30:string;end_day:string;totals:{event:typeof DIRECTORY_EVENTS[number];last7:number;last30:number}[]}
// Saved daily totals began on this Pacific day; earlier visits were never kept.
export const COUNTING_SINCE='2026-12-23'
// First full Pacific day on which a view needed a sign of a person. Earlier views mostly came from crawlers.
export const PERSON_VIEWS_SINCE='2026-12-31'
export const LISTING_NUMBER_LABELS=[
  ['listing_view','Page views'],['call_click','Taps to call'],['sms_click','Taps to text'],
  ['website_click','Taps to your website'],['directions_click','Taps for directions'],
] as const
const day=(v:unknown)=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)
const count=(n:unknown)=>Number.isSafeInteger(n)&&(n as number)>=0
// Malformed or missing data must surface as unavailable, never as zero activity.
export function parseListingNumbers(value:unknown):ListingNumbers|null {
  if(!value||typeof value!=='object')return null
  const v=value as ListingNumbers
  if(!day(v.start_day_7)||!day(v.start_day_30)||!day(v.end_day)||!Array.isArray(v.totals)||v.totals.length!==DIRECTORY_EVENTS.length)return null
  const seen=new Set<string>()
  for(const t of v.totals) {
    if(!t||!DIRECTORY_EVENTS.includes(t.event)||!count(t.last7)||!count(t.last30)||t.last7>t.last30)return null
    seen.add(t.event)
  }
  return seen.size===v.totals.length?v:null
}
export const numberDay=(value:string)=>new Date(`${value}T12:00:00Z`).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})
