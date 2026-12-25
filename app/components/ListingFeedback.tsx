'use client'
import React,{useEffect,useRef,useState} from 'react'
import {PROBLEMS,type FeedbackAnswer} from '@/lib/local-feedback'
import {FEEDBACK_SENT,feedbackKey,sendListingFeedback} from './sendListingFeedback'

const button='inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#19352d] hover:border-[#19352d] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700'
const link='inline-flex min-h-11 items-center font-semibold text-[#19352d] underline underline-offset-4 focus-visible:outline focus-visible:outline-2'

export default function ListingFeedback({businessId,businessName,reportHref}:{businessId:string;businessName:string;reportHref:string}) {
  const [choosing,setChoosing]=useState(false)
  const [busy,setBusy]=useState(false)
  const [sent,setSent]=useState<FeedbackAnswer|null>(null)
  const [failed,setFailed]=useState(false)
  const reasons=useRef<HTMLParagraphElement>(null)
  useEffect(()=>{
    const recall=()=>{try {const saved=sessionStorage.getItem(feedbackKey(businessId));if(saved)setSent(saved as FeedbackAnswer)} catch {/* Storage can be blocked. */}}
    recall();window.addEventListener(FEEDBACK_SENT,recall)
    const open=()=>{if(window.location.hash==='#listing-problem')setChoosing(true)}
    open();window.addEventListener('hashchange',open)
    return()=>{window.removeEventListener('hashchange',open);window.removeEventListener(FEEDBACK_SENT,recall)}
  },[businessId])
  async function send(answer:FeedbackAnswer) {
    if(busy)return
    setBusy(true);setFailed(false)
    if(await sendListingFeedback(businessId,answer))setSent(answer)
    else setFailed(true)
    setBusy(false)
  }
  return <section id="listing-problem" aria-labelledby="listing-feedback-heading" className="mb-6 scroll-mt-24 rounded-xl border border-[#dce5d5] bg-[#f6f8f2] px-4 py-3 text-sm text-slate-700">
    {sent ? <div role="status">
      <h2 id="listing-feedback-heading" className="font-bold text-[#19352d]">Thanks for telling us</h2>
      {sent==='helpful'
        ? <p>Glad it helped. <a href="#write-review" className={link}>Write a review for your neighbors</a></p>
        : <p>We will check it. The listing stays as it is until we do. <a href={reportHref} className={link}>Add details (sign-in needed)</a></p>}
    </div> : <>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 id="listing-feedback-heading" className="font-bold text-[#19352d]">{choosing?'What was wrong?':'Was this listing helpful?'}</h2>
        {!choosing&&<div className="flex gap-2">
          <button type="button" disabled={busy} onClick={()=>send('helpful')} aria-label={`Yes, the ${businessName} listing was helpful`} className={button}><span aria-hidden="true" className="mr-1.5">👍</span>Yes</button>
          <button type="button" disabled={busy} onClick={()=>{setChoosing(true);requestAnimationFrame(()=>reasons.current?.focus())}} aria-label={`No, something is wrong with the ${businessName} listing`} className={button}><span aria-hidden="true" className="mr-1.5">👎</span>No</button>
        </div>}
      </div>
      {choosing&&<>
        <p ref={reasons} tabIndex={-1} className="mt-1 text-slate-600 focus:outline-none">Tap one. No sign-up needed.</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {PROBLEMS.map(([value,label])=><button key={value} type="button" disabled={busy} onClick={()=>send(value)} className={button}>{label}</button>)}
          <button type="button" disabled={busy} onClick={()=>setChoosing(false)} className="inline-flex min-h-11 items-center px-2 underline underline-offset-4">Cancel</button>
        </div>
      </>}
      {failed&&<p role="alert" className="mt-2 font-semibold text-amber-900">That did not go through. Please try again.</p>}
    </>}
  </section>
}
