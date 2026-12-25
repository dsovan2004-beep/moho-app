'use client'
import React,{useCallback,useEffect,useState} from 'react'
import {getSupabaseClient} from '@/lib/supabase'
import {PROBLEMS,parseLocalFeedback,type LocalFeedbackReport} from '@/lib/local-feedback'

const small='min-h-11 shrink-0 rounded-xl border border-slate-300 px-4 text-sm font-semibold disabled:opacity-50'
export default function LocalFeedbackInbox() {
  const [report,setReport]=useState<LocalFeedbackReport|null>(null)
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  const [busy,setBusy]=useState('')
  const load=useCallback(async()=>{
    setLoading(true);setError('')
    try {
      const {data,error}=await getSupabaseClient().rpc('admin_local_feedback')
      const parsed=error?null:parseLocalFeedback(data)
      setReport(parsed)
      if(!parsed)setError('Feedback from locals is unavailable. Check admin access and try Refresh. This does not mean nothing was reported.')
    } catch {setReport(null);setError('Feedback from locals is unavailable. Try Refresh.')} finally {setLoading(false)}
  },[])
  useEffect(()=>{void load()},[load])
  async function close(kind:'listing'|'suggestion',id:string) {
    setBusy(id);setError('')
    try {
      const {error}=await getSupabaseClient().rpc('admin_close_local_feedback',{p_kind:kind,p_id:id})
      if(error)setError('That could not be saved. Please try again.')
      else await load()
    } catch {setError('That could not be saved. Please try again.')} finally {setBusy('')}
  }
  return <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5" aria-labelledby="local-feedback-heading">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 id="local-feedback-heading" className="text-lg font-bold text-[#19352d]">What locals told us</h2>
      <button type="button" onClick={load} disabled={loading} className={small}>Refresh</button>
    </div>
    <p className="mt-2 text-sm text-slate-600">Anyone can send these without an account, so treat each one as a reason to check an official source, not as proof. Nothing here changes a listing.</p>
    {loading&&!report&&<p role="status" className="mt-4 text-sm">Loading…</p>}
    {error&&<p role="alert" className="mt-4 text-sm text-amber-800">{error}</p>}
    {report&&<>
      <p className="mt-3 text-sm font-semibold">Last 30 days: {report.totals.helpful} helpful · {report.totals.problems} problems</p>
      <h3 className="mt-5 font-semibold text-[#19352d]">Listings to check ({report.listings.length})</h3>
      {report.listings.length===0?<p className="mt-1 text-sm">Nothing waiting.</p>:<ul className="mt-1 divide-y divide-slate-200 text-sm">{report.listings.map(row=><li key={row.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
        <div className="min-w-0"><a href={`/business/${row.id}?measurement=test`} target="_blank" rel="noopener noreferrer" className="break-words font-semibold underline">{row.name}</a> <span className="text-slate-600">· {row.city}</span>
          <p>{PROBLEMS.filter(([key])=>row[key]>0).map(([key,label])=>`${label} (${row[key]})`).join(' · ')}</p><p className="text-slate-600">Latest {row.last_day}</p></div>
        <button type="button" disabled={busy===row.id} onClick={()=>close('listing',row.id)} aria-label={`Mark ${row.name} as checked`} className={small}>Mark as checked</button>
      </li>)}</ul>}
      <h3 className="mt-5 font-semibold text-[#19352d]">Suggested businesses ({report.suggestions.length})</h3>
      {report.suggestions.length===0?<p className="mt-1 text-sm">Nothing waiting.</p>:<ul className="mt-1 divide-y divide-slate-200 text-sm">{report.suggestions.map(row=><li key={row.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
        <div className="min-w-0"><p className="break-words"><strong>{row.name}</strong> <span className="text-slate-600">· {row.city}{row.times>1?` · suggested ${row.times} times`:''}</span></p>
          {row.service&&<p className="break-words">{row.service}</p>}
          <a href={`/directory?${new URLSearchParams({city:'All Cities',q:row.name})}`} target="_blank" rel="noopener noreferrer" className="underline">Already listed?</a></div>
        <button type="button" disabled={busy===row.id} onClick={()=>close('suggestion',row.id)} aria-label={`Mark ${row.name} as handled`} className={small}>Mark as handled</button>
      </li>)}</ul>}
    </>}
  </section>
}
