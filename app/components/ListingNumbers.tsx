'use client'
import React,{useCallback,useEffect,useState} from 'react'
import {getSupabaseClient} from '@/lib/supabase'
import {COUNTING_SINCE,PERSON_VIEWS_SINCE,LISTING_NUMBER_LABELS,numberDay,parseListingNumbers,type ListingNumbers as Numbers} from '@/lib/listing-numbers'

export function ListingNumbersTable({numbers,name}:{numbers:Numbers;name:string}) {
  const quiet=numbers.totals.every(t=>t.last30===0)
  return <>
    <table className="mt-2 w-full text-sm">
      <caption className="sr-only">Numbers for {name}</caption>
      <thead><tr className="border-b text-slate-600"><th scope="col" className="py-2 text-left font-medium"><span className="sr-only">What was counted</span></th><th scope="col" className="py-2 pl-3 text-right font-medium">Last 7 days</th><th scope="col" className="py-2 pl-3 text-right font-medium">Last 30 days</th></tr></thead>
      <tbody>{LISTING_NUMBER_LABELS.map(([event,label])=>{const t=numbers.totals.find(r=>r.event===event)!;return <tr key={event} className="border-b border-slate-100"><th scope="row" className="py-2 text-left font-normal">{label}</th><td className="py-2 pl-3 text-right font-bold tabular-nums">{t.last7}</td><td className="py-2 pl-3 text-right font-bold tabular-nums">{t.last30}</td></tr>})}</tbody>
    </table>
    {quiet&&<p className="mt-3 text-sm text-slate-600">Nothing counted yet. MoHoLocal is new, so small numbers are normal.</p>}
    <p className="mt-3 text-sm text-slate-600">Through {numberDay(numbers.end_day)}, Pacific time.{numbers.start_day_30<COUNTING_SINCE&&<> Counting began {numberDay(COUNTING_SINCE)}, so the 30 days are not complete yet.</>}</p>
    {numbers.start_day_30<PERSON_VIEWS_SINCE&&<p className="mt-2 text-sm text-slate-600">Page views from before {numberDay(PERSON_VIEWS_SINCE)} include many automated visits, so they look higher than the number of real visits.</p>}
    <details className="mt-1 text-sm text-slate-600">
      <summary className="flex min-h-11 cursor-pointer items-center underline underline-offset-4">What these numbers mean</summary>
      <ul className="list-disc space-y-1 pl-5 pb-2">
        <li>A tap means someone pressed the button. It does not mean the call, text or visit happened.</li>
        <li>One person can be counted more than once, and a few visits may still be automated.</li>
        <li>A page view counts once someone scrolls, taps, types or moves the mouse. Just loading the page does not count.</li>
        <li>Page views count your listing’s own page. Call, text and website taps also count from search results and city pages, so taps can be higher than views.</li>
        <li>Your own visits are left out while you are signed in here. People who ask not to be tracked are not counted.</li>
        <li>Directions taps were added in late December 2026, a little after the others.</li>
        <li>We only keep totals. We cannot tell you who visited.</li>
      </ul>
    </details>
  </>
}

export default function ListingNumbers({businessId,name}:{businessId:string;name:string}) {
  const [numbers,setNumbers]=useState<Numbers|null>(null)
  const [loading,setLoading]=useState(true)
  const load=useCallback(async()=>{
    setLoading(true)
    try {
      const {data,error}=await getSupabaseClient().rpc('owner_listing_numbers',{bid:businessId})
      setNumbers(error?null:parseListingNumbers(data))
    } catch {setNumbers(null)} finally {setLoading(false)}
  },[businessId])
  useEffect(()=>{void load()},[load])
  return <section className="mt-3 border-t pt-3" aria-label={`Numbers for ${name}`}>
    <h3 className="font-semibold">Your listing’s numbers</h3>
    {loading?<p role="status" className="mt-2 text-sm">Loading your numbers…</p>
      :numbers?<ListingNumbersTable numbers={numbers} name={name}/>
      :<div className="mt-2 text-sm"><p role="alert">Your numbers could not be loaded. This does not mean they are zero.</p><button type="button" onClick={()=>void load()} className="mt-2 min-h-11 rounded-xl border border-slate-300 px-4 font-semibold">Try again</button></div>}
  </section>
}
