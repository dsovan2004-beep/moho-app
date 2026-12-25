'use client'
import {useEffect} from 'react'
import type {AnchorHTMLAttributes} from 'react'
import {getSupabaseClient} from '@/lib/supabase'
import {RELAUNCH_CITY_NAMES} from '@/lib/cities'
import {noteContact} from '@/lib/contact-follow-up'
import type {DIRECTORY_EVENTS} from '@/lib/directory-metrics'
export async function recordDirectoryInteraction(businessId:string,event:typeof DIRECTORY_EVENTS[number],city?:string) {
  try {
    if(navigator.doNotTrack==='1'||(navigator as Navigator&{globalPrivacyControl?:boolean}).globalPrivacyControl)return
    if(localStorage.getItem('moho-measurement')==='off')return
    // Operator browsing must not become resident engagement.
    const {data:{session}}=await getSupabaseClient().auth.getSession()
    if(session?.user.email?.toLowerCase()==='dsovan2004@gmail.com')return
    const test=new URLSearchParams(location.search).get('measurement')==='test'
    void fetch('/api/directory-events',{method:'POST',credentials:'omit',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({businessId,event,city:RELAUNCH_CITY_NAMES.some(c=>c===city)?city:null,test})}).catch(()=>{})
  } catch {/* Measurement must never block browsing or contact. */}
}
export default function DirectoryMeasurement({businessId,city}:{businessId:string;city?:string}) {
  useEffect(()=>{
    let recorded=false
    const record=()=>{if(!recorded&&document.visibilityState==='visible'){recorded=true;void recordDirectoryInteraction(businessId,'listing_view',city)}}
    record();document.addEventListener('visibilitychange',record)
    return()=>document.removeEventListener('visibilitychange',record)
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
