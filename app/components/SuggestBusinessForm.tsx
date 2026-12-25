'use client'
import React,{useEffect,useId,useState} from 'react'
import Link from 'next/link'
import {RELAUNCH_CITY_NAMES} from '@/lib/cities'
import {suggestionProblem} from '@/lib/local-feedback'
import {isTestVisit} from './sendListingFeedback'

const field='mt-1 block min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base font-normal text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#19352d]'

export default function SuggestBusinessForm({city,name:startName='',service:startService=''}:{city?:string;name?:string;service?:string}) {
  const id=useId()
  const known=(value?:string)=>RELAUNCH_CITY_NAMES.some(c=>c===value)?value!:''
  const [name,setName]=useState(startName)
  const [town,setTown]=useState(known(city))
  const [service,setService]=useState(startService)
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const [saved,setSaved]=useState('')
  // The city picker in the menu changes the address while someone is typing here.
  useEffect(()=>{if(known(city))setTown(known(city))},[city])
  async function submit(event:React.FormEvent) {
    event.preventDefault()
    if(busy)return
    const problem=suggestionProblem(name,town,service)
    setError(problem??'')
    if(problem)return
    setBusy(true)
    try {
      const res=await fetch('/api/suggest-business',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,city:town,service,test:isTestVisit()})})
      if(res.ok) {setSaved(name.trim());setName('');setService('')}
      else setError(res.status===429?'We have a lot of suggestions to check right now. Please try again tomorrow, or send the full listing instead.'
        :res.status===400?'Please check the name and city, and leave out links and phone numbers.':'Your suggestion could not be saved. Please try again.')
    } catch {setError('Your suggestion could not be saved. Please try again.')}
    finally {setBusy(false)}
  }
  if(saved)return <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-slate-800">
    <p className="font-bold text-[#19352d]">Thanks! We will look into {saved}.</p>
    <p className="mt-1">If we can confirm it with an official source, we will add it to the directory.</p>
    <button type="button" onClick={()=>setSaved('')} className="mt-1 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Suggest another</button>
  </div>
  return <form onSubmit={submit} noValidate className="space-y-3 text-left text-sm text-slate-800">
    <div className="grid gap-3 sm:grid-cols-2">
      <label htmlFor={`${id}-name`} className="block font-semibold">Business name
        <input id={`${id}-name`} value={name} onChange={e=>setName(e.target.value)} maxLength={120} required autoComplete="off" className={field}/></label>
      <label htmlFor={`${id}-city`} className="block font-semibold">City
        <select id={`${id}-city`} value={town} onChange={e=>setTown(e.target.value)} required className={field}><option value="">Choose a city</option>{RELAUNCH_CITY_NAMES.map(c=><option key={c}>{c}</option>)}</select></label>
    </div>
    <label htmlFor={`${id}-service`} className="block font-semibold">What do they do? <span className="font-normal text-slate-600">(optional)</span>
      <input id={`${id}-service`} value={service} onChange={e=>setService(e.target.value)} maxLength={160} autoComplete="off" placeholder="For example, dog grooming" className={field}/></label>
    {error&&<p role="alert" className="font-semibold text-amber-900">{error}</p>}
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <button type="submit" disabled={busy} className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#19352d] px-5 py-2 font-semibold text-white disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{busy?'Sending…':'Suggest it'}</button>
      <span className="text-slate-600">No sign-up needed.</span>
    </div>
    <p className="text-slate-600">Your own business? <Link href="/submit-business" className="inline-flex min-h-11 items-center font-semibold text-[#19352d] underline underline-offset-4">Send the full listing</Link></p>
  </form>
}
