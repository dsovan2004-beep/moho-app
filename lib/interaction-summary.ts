import {RELAUNCH_CITY_NAMES} from './cities'
import {DIRECTORY_EVENTS} from './directory-metrics'
export type InteractionCity={city:string;event:typeof DIRECTORY_EVENTS[number];last7:number;last30:number}
export type InteractionBusiness={id:string;name:string;views7:number;contacts7:number;views30:number;contacts30:number}
export type InteractionSummary={start_day_7:string;start_day_30:string;end_day:string;first_recorded_day:string|null;cities:InteractionCity[];businesses:InteractionBusiness[]}
// The saved admin summary lists these per city; its listing taps also include directions.
export const SUMMARY_EVENTS:readonly (typeof DIRECTORY_EVENTS[number])[]=DIRECTORY_EVENTS.filter(e=>e!=='directions_click')
export const INTERACTION_CITIES=[...RELAUNCH_CITY_NAMES,'Not specified']
const day=(v:unknown)=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)
const count=(n:unknown)=>Number.isSafeInteger(n)&&(n as number)>=0
// Malformed or missing data must surface as unavailable, never as zero activity.
export function parseInteractionSummary(value:unknown):InteractionSummary|null {
  if(!value||typeof value!=='object')return null
  const v=value as InteractionSummary
  if(!day(v.start_day_7)||!day(v.start_day_30)||!day(v.end_day)||(v.first_recorded_day!==null&&!day(v.first_recorded_day)))return null
  if(!Array.isArray(v.cities)||v.cities.length!==INTERACTION_CITIES.length*SUMMARY_EVENTS.length||!Array.isArray(v.businesses))return null
  const seen=new Set<string>()
  for(const r of v.cities) {
    if(!r||!INTERACTION_CITIES.includes(r.city)||!SUMMARY_EVENTS.includes(r.event)||!count(r.last7)||!count(r.last30)||r.last7>r.last30)return null
    seen.add(`${r.city}|${r.event}`)
  }
  if(seen.size!==v.cities.length)return null
  for(const b of v.businesses)if(!b||typeof b.id!=='string'||typeof b.name!=='string'||![b.views7,b.contacts7,b.views30,b.contacts30].every(count))return null
  return v
}
export function interactionTotal(report:InteractionSummary,window:'last7'|'last30') {
  return report.cities.reduce((n,r)=>n+r[window],0)
}
