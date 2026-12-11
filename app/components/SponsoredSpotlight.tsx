'use client'
import React,{useEffect,useState} from 'react'
import Link from 'next/link'
import {isLocalDiscoveryCity} from '@/lib/local-discovery'
import {UUID} from '@/lib/directory-requests'
import type {Spotlight,SpotlightBusiness,SpotlightContext} from '@/lib/sponsorships'

export function SpotlightCard({campaign,business}:{campaign:Pick<Spotlight,'city'|'category'>;business:Pick<SpotlightBusiness,'id'|'name'>}) {
  return <aside aria-label="Sponsored business spotlight" className="mb-5 rounded-2xl border border-amber-300 bg-amber-50 p-5">
    <p className="text-xs font-bold uppercase tracking-widest text-amber-900">Sponsored · Paid placement</p>
    <h2 className="mt-2 text-lg font-bold text-[#18324f]">{business.name}</h2>
    <p className="mt-2 text-sm text-slate-700">{campaign.category} · {campaign.city}</p>
    <p className="mt-2 text-sm text-slate-600">Sponsorship is not a recommendation or a quality guarantee. Check the listing’s service details and availability directly.</p>
    <Link rel="sponsored" href={`/business/${business.id}?${new URLSearchParams({city:campaign.city})}`} className="mt-3 inline-flex min-h-11 items-center font-semibold text-[#19352d] underline underline-offset-4">View services &amp; contact →</Link>
  </aside>
}

export default function SponsoredSpotlight(context:SpotlightContext) {
  const [loaded,setLoaded]=useState<{contextKey:string;city:string;category:string;business:{id:string;name:string}}|null>(null)
  const contextKey=JSON.stringify([context.city,context.category,context.serviceKey,context.query])
  useEffect(()=>{
    setLoaded(null)
    if(context.query?.trim()||!isLocalDiscoveryCity(context.city)||context.category==='All')return
    let current=true
    let timer:ReturnType<typeof setTimeout>|undefined
    const controller=new AbortController()
    const load=async()=>{
      setLoaded(null)
      try {
        const params=new URLSearchParams({city:context.city,category:context.category})
        if(context.serviceKey)params.set('service',context.serviceKey)
        const started=performance.now()
        const response=await fetch(`/api/spotlight?${params}`,{cache:'no-store',signal:controller.signal})
        if(!response.ok)return
        const {spotlight}=await response.json()
        if(!current||!spotlight||spotlight.city!==context.city||spotlight.category!==context.category
          ||typeof spotlight.business?.id!=='string'||!UUID.test(spotlight.business.id)
          ||typeof spotlight.business?.name!=='string'||spotlight.business.name.length>500
          ||!Number.isFinite(spotlight.remainingMs)||spotlight.remainingMs<=0||spotlight.remainingMs>30*86400000)return
        const remaining=spotlight.remainingMs-(performance.now()-started)
        if(remaining<=0)return
        setLoaded({contextKey,city:spotlight.city,category:spotlight.category,business:spotlight.business})
        // Server time determines eligibility; monotonic delay avoids device-clock drift.
        // Remove before rechecking, so failed refreshes cannot leave an expired ad.
        timer=setTimeout(()=>{if(current)void load()},Math.min(60000,remaining))
      } catch { /* No ad on failure; organic results and contact actions remain usable. */ }
    }
    void load()
    return ()=>{current=false;controller.abort();if(timer)clearTimeout(timer)}
  },[contextKey,context.city,context.category,context.serviceKey,context.query])
  if(!loaded||loaded.contextKey!==contextKey)return null
  return <SpotlightCard campaign={loaded} business={loaded.business}/>
}
