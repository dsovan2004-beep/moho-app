'use client'
import {useEffect} from 'react'
import type {AnchorHTMLAttributes} from 'react'
import {getSupabaseClient} from '@/lib/supabase'
import {RELAUNCH_CITY_NAMES} from '@/lib/cities'
import {noteContact} from '@/lib/contact-follow-up'
import type {DIRECTORY_EVENTS} from '@/lib/directory-metrics'
import {isAutomatedBrowser,whenPersonSeen} from '@/lib/person-signal'
// Owners now see these totals, so an owner's own signed-in visits must not add to them.
const owned=new Map<string,Promise<boolean>>()
function ownsListing(userId:string,businessId:string) {
  const key=`${userId}|${businessId}`
  if(!owned.has(key))owned.set(key,(async()=>{
    const {data,error}=await getSupabaseClient().from('business_owners').select('business_id').eq('user_id',userId).eq('business_id',businessId).maybeSingle()
    if(error)owned.delete(key)
    return !!data
  })().catch(()=>{owned.delete(key);return false}))
  return owned.get(key)!
}
export async function recordDirectoryInteraction(businessId:string,event:typeof DIRECTORY_EVENTS[number],city?:string) {
  try {
    const test=new URLSearchParams(location.search).get('measurement')==='test'
    // Marked tests are never saved, so automated checks may still use them.
    if(!test&&isAutomatedBrowser(navigator))return
    if(navigator.doNotTrack==='1'||(navigator as Navigator&{globalPrivacyControl?:boolean}).globalPrivacyControl)return
    if(localStorage.getItem('moho-measurement')==='off')return
    // Operator browsing must not become resident engagement.
    const {data:{session}}=await getSupabaseClient().auth.getSession()
    if(session?.user.email?.toLowerCase()==='dsovan2004@gmail.com')return
    if(session&&await ownsListing(session.user.id,businessId))return
    void fetch('/api/directory-events',{method:'POST',credentials:'omit',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({businessId,event,city:RELAUNCH_CITY_NAMES.some(c=>c===city)?city:null,test})}).catch(()=>{})
  } catch {/* Measurement must never block browsing or contact. */}
}
export default function DirectoryMeasurement({businessId,city}:{businessId:string;city?:string}) {
  useEffect(()=>{
    // Crawlers open and render pages but do not touch them, so opening alone is not a view.
    let recorded=false,present=false
    const record=()=>{if(present&&!recorded&&document.visibilityState==='visible'){recorded=true;void recordDirectoryInteraction(businessId,'listing_view',city)}}
    const stop=whenPersonSeen(()=>{present=true;record()})
    document.addEventListener('visibilitychange',record)
    return()=>{stop();document.removeEventListener('visibilitychange',record)}
  },[businessId,city])
  return null
}

// One contact tap: counted for the directory, and remembered in this tab for the follow-up question.
export function contactTapped(businessId:string,event:typeof DIRECTORY_EVENTS[number],city?:string,businessName?:string) {
  void recordDirectoryInteraction(businessId,event,city)
  if(businessName)try {noteContact(sessionStorage,businessId,businessName)} catch {/* Storage can be blocked. */}
}
export function MeasuredContactLink({businessId,businessName,city,event,...props}:AnchorHTMLAttributes<HTMLAnchorElement>&{businessId?:string;businessName?:string;city?:string;event?:typeof DIRECTORY_EVENTS[number]}) {
  return <a {...props} onClick={()=>{if(businessId&&event)contactTapped(businessId,event,city,businessName)}} />
}
