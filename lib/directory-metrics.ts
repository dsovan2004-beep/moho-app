import {UUID} from './directory-requests'
import {RELAUNCH_CITY_NAMES} from './cities'
export const DIRECTORY_EVENTS=['listing_view','call_click','website_click','sms_click','directions_click'] as const
export function directoryMetric(body:unknown) {
  if(!body||typeof body!=='object'||Array.isArray(body))return null
  const b=body as Record<string,unknown>
  if(Object.keys(b).some(k=>!['businessId','city','event','test'].includes(k)))return null
  if(typeof b.businessId!=='string'||!UUID.test(b.businessId)||typeof b.event!=='string'||!DIRECTORY_EVENTS.includes(b.event as any)||typeof b.test!=='boolean')return null
  if(b.city!==null && (typeof b.city!=='string'||!RELAUNCH_CITY_NAMES.some(c=>c===b.city)))return null
  return {businessId:b.businessId.toLowerCase(),city:b.city as string|null,event:b.event as typeof DIRECTORY_EVENTS[number],test:b.test}
}
