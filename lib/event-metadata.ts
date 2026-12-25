import { shareImage } from './share-image'
import type {Metadata} from 'next'
import type {Event} from './supabase'
import {RELAUNCH_CITY_NAMES} from './cities'
import {eventDateParts,isUpcomingEvent} from './event-dates'
const base='https://www.moholocal.com'
export function eventDetailMetadata(event:Pick<Event,'id'|'title'|'city'|'start_date'|'end_date'|'location'|'image_url'>,now=new Date()):Metadata {
 const date=eventDateParts(event.start_date).date
 const past=!isUpcomingEvent(event,now)
 const title=`${event.title} — ${event.city} | MoHoLocal`
 const description=`${past?'Past event':'Event'} in ${event.city} on ${date}${event.location?` at ${event.location}`:''}. Check organizer details for attendance and changes.`
 const url=`${base}/events/${event.id}`
 const images=[event.image_url?.startsWith('https://')?{url:event.image_url,alt:event.title}:shareImage(event.city)]
 return {title,description,alternates:{canonical:url},...(!RELAUNCH_CITY_NAMES.some(city=>city===event.city)?{robots:{index:false,follow:true}}:{}),openGraph:{title,description,url,type:'website',siteName:'MoHoLocal',images},twitter:{card:'summary_large_image',title,description,images}}
}

// Season and month views are slices of one city calendar, so they share its address.
export function eventsMetadata(params:{city?:unknown}):Metadata {
 const city=RELAUNCH_CITY_NAMES.find(name=>name===params.city)
 const title=city?`${city} Events: Dates, Times & Places | MoHoLocal`:'Community events in Mountain House, Tracy, Lathrop & Manteca | MoHoLocal'
 const description=`Upcoming community events, classes and family activities in ${city?`${city}, CA`:'Mountain House, Tracy, Lathrop and Manteca'}, with dates, times and organizer links.`
 const url=`${base}/events${city?`?${new URLSearchParams({city})}`:''}`
 return {title,description,alternates:{canonical:url},openGraph:{title,description,url,type:'website',siteName:'MoHoLocal',images:[shareImage(city)]}}
}
