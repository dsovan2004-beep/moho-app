'use client'
import {useEffect} from 'react'
import type {AnchorHTMLAttributes} from 'react'
import {getSupabaseClient} from '@/lib/supabase'
import {RELAUNCH_CITY_NAMES} from '@/lib/cities'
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

export function MeasuredContactLink({businessId,city,event,...props}:AnchorHTMLAttributes<HTMLAnchorElement>&{businessId?:string;city?:string;event?:typeof DIRECTORY_EVENTS[number]}) {
  return <a {...props} onClick={()=>{if(businessId&&event)void recordDirectoryInteraction(businessId,event,city)}} />
}
