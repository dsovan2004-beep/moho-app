'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { RELAUNCH_CITY_NAMES } from '@/lib/cities'
import { getSupabaseClient } from '@/lib/supabase'
import { savedSubmissionReference } from '@/lib/submission-receipt'
import { ITEM_KINDS, itemCity, itemDraftProblem, itemReport, type ItemStatus } from '@/lib/lost-items'
import SubmissionReceipt from './SubmissionReceipt'
import { RequestAccount, useRequestAccount } from './RequestAccount'

const SIGNAL_URL = 'https://moho-ingestion.dsovan2004.workers.dev/submit-signal'
const field = 'mt-1 block w-full min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base'
const choice = (chosen: boolean) => `min-h-11 rounded-xl border px-3 py-2 text-left text-sm font-semibold ${chosen ? 'border-[#19352d] bg-[#19352d] text-white' : 'border-slate-300 bg-white text-slate-700'}`
const localToday = () => new Date().toLocaleDateString('en-CA')

export default function LostItemForm() {
  const params = useSearchParams()
  const { user, checking } = useRequestAccount()
  const [status, setStatus] = useState<ItemStatus | ''>(params.get('status') === 'found' ? 'found' : params.get('status') === 'lost' ? 'lost' : '')
  const [city, setCity] = useState<string>(itemCity(params.get('city')) ?? '')
  const [kind, setKind] = useState('')
  const [label, setLabel] = useState('')
  const [where, setWhere] = useState('')
  const [date, setDate] = useState(localToday)
  const [details, setDetails] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'uncertain'>('idle')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')
  const found = status === 'found'
  const packageItem = kind === 'package'

  async function send(event: React.FormEvent) {
    event.preventDefault()
    if (!user || state !== 'idle') return
    const draft = { kind, label, where, date, details }
    const problem = !status ? 'Choose whether you lost it or found it.' : !city ? 'Choose the city.' : itemDraftProblem(draft, localToday())
    setError(problem ?? '')
    if (problem) return
    setState('sending')
    let started = false
    try {
      const { data: { session } } = await getSupabaseClient().auth.getSession()
      if (!session?.access_token) throw new Error()
      started = true
      const res = await fetch(SIGNAL_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ ...itemReport(draft), city, submission_type: 'lost_pet', pet_status: status }),
      })
      const result = await res.json().catch(() => null) as { message?: string } | null
      if (!res.ok) {
        setError(res.status === 429 ? 'You have reached today’s limit for new reports. Please try again tomorrow.' : 'Your report was not saved. Please check it and try again.')
        setState('idle')
        return
      }
      const saved = savedSubmissionReference(result)
      if (saved) { setReference(saved); setState('idle') } else setState('uncertain')
    } catch {
      if (started) setState('uncertain')
      else { setError('Please check that you are signed in, then try again.'); setState('idle') }
    }
  }

  if (reference) return <div>
    <SubmissionReceipt reference={reference} onAnother={() => { setReference(''); setKind(''); setLabel(''); setWhere(''); setDetails('') }} />
    <p className="mx-auto max-w-xl px-2 pb-8 text-slate-700">Once it is published, neighbors can message you privately on MoHoLocal. Look in your <Link href="/messages" className="font-semibold underline">inbox</Link>, and mark the item returned under <Link href="/my-pet-reports" className="font-semibold underline">my lost and found reports</Link>.</p>
  </div>

  const query = new URLSearchParams({ ...(city ? { city } : {}), ...(status ? { status } : {}) })
  return <>
    {!user && !checking && <RequestAccount returnTo={`/lost-items/post${query.size ? `?${query}` : ''}`} />}
    <form onSubmit={send} noValidate>
      <fieldset disabled={!user || state !== 'idle'} className="min-w-0 space-y-6 disabled:opacity-60">
        <div role="group" aria-labelledby="item-status"><p id="item-status" className="font-bold">What happened?</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <button type="button" aria-pressed={status === 'lost'} onClick={() => setStatus('lost')} className={choice(status === 'lost')}>I lost something</button>
            <button type="button" aria-pressed={found} onClick={() => setStatus('found')} className={choice(found)}>I found something, or got someone’s package</button>
          </div></div>
        <div role="group" aria-labelledby="item-city"><p id="item-city" className="font-bold">City</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">{RELAUNCH_CITY_NAMES.map(name => <button key={name} type="button" aria-pressed={city === name} onClick={() => setCity(name)} className={choice(city === name)}>{name}</button>)}</div></div>
        <label className="block font-bold">What is it?<select value={kind} onChange={e => setKind(e.target.value)} className={`${field} font-normal`}><option value="">Choose one</option>{ITEM_KINDS.map(item => <option key={item.key} value={item.key}>{item.emoji} {item.label}</option>)}</select></label>
        <label className="block font-bold">Short description<input value={label} onChange={e => setLabel(e.target.value)} maxLength={80} placeholder={packageItem ? 'Medium box, delivered to the wrong house' : 'Small brown wallet'} className={`${field} font-normal`} /></label>
        <label className="block font-bold">{found ? 'Where was it found?' : 'Where was it lost?'}<input value={where} onChange={e => setWhere(e.target.value)} maxLength={120} placeholder="Near Lincoln Park, or a street name" className={`${field} font-normal`} /><span className="mt-1 block text-sm font-normal text-slate-600">A park, store or street name is enough. Leave out house numbers.</span></label>
        <label className="block font-bold">{found ? 'Date found' : 'Date lost'}<input type="date" value={date} max={localToday()} onChange={e => setDate(e.target.value)} className={`${field} font-normal`} /></label>
        <label className="block font-bold">Anything else? <span className="font-normal text-slate-600">(optional)</span><textarea value={details} onChange={e => setDetails(e.target.value)} maxLength={1000} rows={3} className={`${field} font-normal`} /></label>
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <p className="font-bold">Keep these out of your post</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Names, home addresses, phone numbers, and card, ID or tracking numbers.</li>
            {found
              ? <li>One detail only the owner would know, such as {packageItem ? 'the name on the label' : 'what is inside or a mark on it'}. Ask for it before you hand the item over.</li>
              : <li>One detail that proves it is yours, such as {packageItem ? 'the name on the label' : 'what is inside or a mark on it'}. You can use it privately later.</li>}
          </ul>
        </div>
        {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 font-semibold text-red-800">{error}</p>}
        <button className="min-h-11 w-full rounded-xl bg-[#19352d] px-5 py-3 font-bold text-white">{state === 'sending' ? 'Sending…' : 'Send for review'}</button>
        <p className="text-sm text-slate-600">We read every report before it goes on the site. It shows for 30 days, and you can renew it.</p>
      </fieldset>
      {state === 'uncertain' && <p role="alert" className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950"><strong>We couldn’t confirm that your report was saved.</strong> It may have been. Please don’t send it again right away.</p>}
    </form>
  </>
}
