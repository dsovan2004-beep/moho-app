import {isLocalDiscoveryCity} from './local-discovery'
import {UUID} from './directory-requests'
import {serviceForCategory} from './services'

export interface Spotlight {
  id:string
  businessId:string
  city:string
  category:string
  serviceKey?:string
  startsAt:string
  endsAt:string
  approved:boolean
  paymentConfirmed:boolean
}
export interface SpotlightContext {city:string;category:string;serviceKey?:string;query?:string}
export interface SpotlightBusiness {
  id:string;name:string;city:string;category:string;status:string;verified:boolean
  listing_checks?:{service_areas:string[];service_tags:string[]} | {service_areas:string[];service_tags:string[]}[] | null
}

// Public delivery configuration only. Never store customer emails, receipts or
// payment credentials here. Add only after real payment and editorial acceptance.
// Empty means no sponsor: no demo sponsor, request, impression or revenue is created.
export const SPOTLIGHTS:readonly Spotlight[]=[]
const categories=['Restaurants','Home Services','Pet Services','Health & Wellness','Beauty & Spa','Education','Automotive','Retail','Real Estate']

export function validSpotlight(s:Spotlight) {
  const start=Date.parse(s.startsAt),end=Date.parse(s.endsAt)
  return UUID.test(s.businessId)&&/^[a-z0-9-]{1,80}$/.test(s.id)
    &&isLocalDiscoveryCity(s.city)&&categories.includes(s.category)
    &&(!s.serviceKey||Boolean(serviceForCategory(s.serviceKey,s.category)))
    &&Number.isFinite(start)&&Number.isFinite(end)&&end>start&&end-start<=30*86400000
    &&s.approved===true&&s.paymentConfirmed===true
}
export function activeSpotlight(rows:readonly Spotlight[],context:SpotlightContext,now=new Date()):Spotlight|undefined {
  if(context.query?.trim()||!isLocalDiscoveryCity(context.city)||!Number.isFinite(now.getTime()))return
  const matches=rows.filter(s=>validSpotlight(s)&&s.city===context.city&&s.category===context.category
    &&(s.serviceKey??'')===(context.serviceKey??'')
    &&Date.parse(s.startsAt)<=now.getTime()&&now.getTime()<Date.parse(s.endsAt))
  // Overlapping sold inventory is a configuration error, not undisclosed rotation.
  return matches.length===1?matches[0]:undefined
}
export function spotlightBusinessEligible(s:Spotlight,b:SpotlightBusiness) {
  if(!validSpotlight(s)||b.id!==s.businessId||b.status!=='approved'||b.verified!==true||b.category!==s.category)return false
  const checks=Array.isArray(b.listing_checks)?b.listing_checks:b.listing_checks?[b.listing_checks]:[]
  const service=s.serviceKey?serviceForCategory(s.serviceKey,s.category):undefined
  return checks.some(c=>c.service_areas?.includes(s.city)&&(!service||c.service_tags?.includes(service.tag)))
}

// Audit all booked windows, including future ones, before a release can sell
// conflicting inventory. Adjacent end-exclusive windows are allowed.
export function spotlightConfigErrors(rows:readonly Spotlight[]):string[] {
  const errors:string[]=[]
  const ids=new Set<string>()
  for(const s of rows) {
    if(!validSpotlight(s))errors.push(`Invalid campaign: ${s.id}`)
    if(ids.has(s.id))errors.push(`Duplicate campaign ID: ${s.id}`)
    ids.add(s.id)
  }
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++) {
    const a=rows[i],b=rows[j]
    if(a.city===b.city&&a.category===b.category&&(a.serviceKey??'')===(b.serviceKey??'')
      &&Date.parse(a.startsAt)<Date.parse(b.endsAt)&&Date.parse(b.startsAt)<Date.parse(a.endsAt))
      errors.push(`Overlapping placement: ${a.id} / ${b.id}`)
  }
  return errors
}
