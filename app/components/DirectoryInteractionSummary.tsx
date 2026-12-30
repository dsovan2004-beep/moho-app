'use client'
import React,{useEffect,useState} from 'react'
import {getSupabaseClient} from '@/lib/supabase'
import {PERSON_VIEWS_SINCE,numberDay} from '@/lib/listing-numbers'
import {INTERACTION_CITIES,interactionTotal,parseInteractionSummary,type InteractionSummary} from '@/lib/interaction-summary'

const LABELS=[['listing_view','Views'],['call_click','Call taps'],['website_click','Website taps'],['sms_click','Text taps']] as const

export default function DirectoryInteractionSummary() {
  const [report,setReport]=useState<InteractionSummary|null>(null)
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(false)
  const [span,setSpan]=useState<'last7'|'last30'>('last7')
  async function load() {
    setLoading(true);setError(false);setReport(null)
    try {
      const {data,error}=await getSupabaseClient().rpc('admin_directory_interaction_summary')
      const parsed=error?null:parseInteractionSummary(data)
      if(!parsed)setError(true)
      else setReport(parsed)
    } catch {setError(true)} finally {setLoading(false)}
  }
  useEffect(()=>{void load()},[])
  const week=span==='last7'
  const businesses=report?[...report.businesses].filter(b=>!week||b.views7+b.contacts7>0).sort((a,b)=>week?b.contacts7-a.contacts7||b.views7-a.views7:b.contacts30-a.contacts30||b.views30-a.views30):[]
  return <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5" aria-labelledby="interaction-summary-heading">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 id="interaction-summary-heading" className="text-lg font-bold text-[#19352d]">Directory interactions</h2>
      <div className="flex flex-wrap gap-2">
        {([['last7','7 days'],['last30','30 days']] as const).map(([value,label])=><button key={value} onClick={()=>setSpan(value)} aria-pressed={span===value} className={`min-h-11 rounded-xl border px-4 text-sm font-semibold ${span===value?'border-[#19352d] bg-[#19352d] text-white':'border-slate-300'}`}>{label}</button>)}
        <button onClick={load} disabled={loading} className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-semibold disabled:opacity-50">Refresh interactions</button>
      </div>
    </div>
    <p className="mt-2 text-sm text-slate-600">Private operator view · Pacific calendar days. These are page views and contact-link taps, not unique residents, inquiries, completed calls or bookings. A view counts once someone scrolls, taps, types or moves the mouse, so crawlers that only load a page are left out. Repeat visits still add up. Tests, browsers that identify themselves as automated, your signed-in browsing, owners’ signed-in visits to their own listing and visitors who send a do-not-track signal are not counted.</p>
    {loading&&<p role="status" className="mt-4 text-sm">Loading interaction totals…</p>}
    {error&&<p role="alert" className="mt-4 text-sm text-amber-800">Interaction totals are unavailable. Check admin access and try Refresh interactions. No zero totals have been assumed.</p>}
    {report&&<>
      <p className="mt-3 text-sm font-semibold">{week?report.start_day_7:report.start_day_30} through {report.end_day} · {interactionTotal(report,span)} interactions</p>
      <p className="mt-1 text-sm text-slate-600">{report.first_recorded_day?`Saved counts begin ${report.first_recorded_day}. Earlier days have no saved data.`:'No interactions have been saved yet.'}</p>
      {(week?report.start_day_7:report.start_day_30)<PERSON_VIEWS_SINCE&&<p className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950"><strong>These view totals include crawlers.</strong> Before {numberDay(PERSON_VIEWS_SINCE)}, every page load counted, and nearly all of them were automated. Taps are not affected.</p>}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{INTERACTION_CITIES.map(city=><article key={city} className="rounded-xl border border-slate-200 p-4">
        <h3 className="font-semibold text-[#19352d]">{city}</h3>
        <dl className="mt-3 space-y-2 text-sm">{LABELS.map(([event,label])=><div key={event} className="flex items-start justify-between gap-3"><dt>{label}</dt><dd className="font-bold tabular-nums">{report.cities.find(r=>r.city===city&&r.event===event)![span]}</dd></div>)}</dl>
      </article>)}</div>
      {businesses.length>0&&<div className="mt-5">
        <h3 className="font-semibold text-[#19352d]">Listings, most taps first</h3>
        <p className="mt-1 text-sm text-slate-600">Limited to the 25 most active listings of the past 30 days. Taps here include Get Directions, which the city totals above leave out.</p>
        <ul className="mt-2 divide-y divide-slate-200 text-sm">{businesses.map(b=><li key={b.id} className="flex items-start justify-between gap-3 py-3"><a href={`/business/${b.id}`} className="min-w-0 break-words underline">{b.name}</a><span className="shrink-0 tabular-nums">{week?b.contacts7:b.contacts30} taps · {week?b.views7:b.views30} views</span></li>)}</ul>
      </div>}
    </>}
  </section>
}
