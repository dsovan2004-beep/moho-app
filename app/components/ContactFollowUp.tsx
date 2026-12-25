'use client'
import React,{useEffect,useState} from 'react'
import {usePathname} from 'next/navigation'
import {closeFollowUp,dueFollowUp,noteLeft,type Contact} from '@/lib/contact-follow-up'
import {sendListingFeedback} from './sendListingFeedback'

const button='inline-flex min-h-11 flex-1 items-center justify-center rounded-xl px-4 py-2 text-center text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700'

// Asks once, after a visitor returns from calling a business or opening its website.
export default function ContactFollowUp() {
  const pathname=usePathname()
  const [contact,setContact]=useState<Contact|null>(null)
  const [helped,setHelped]=useState(false)
  useEffect(()=>{
    const check=()=>{
      try {
        if(document.visibilityState==='hidden')noteLeft(sessionStorage)
        else {
          const due=dueFollowUp(sessionStorage)
          if(due) {setHelped(false);setContact(due)}
        }
      } catch {/* Storage can be blocked; the question is optional. */}
    }
    check();document.addEventListener('visibilitychange',check)
    return()=>document.removeEventListener('visibilitychange',check)
  },[])
  if(!contact||/^\/(admin|login|register|auth|forgot-password|reset-password)(\/|$)/.test(pathname))return null
  const answered=()=>{try {closeFollowUp(sessionStorage,contact.id)} catch {/* As above. */}}
  const close=()=>{answered();setContact(null)}
  // Staying on the same address keeps the visitor's place; from elsewhere this opens the listing.
  const target=(hash:string)=>`/business/${contact.id}${pathname===`/business/${contact.id}`?window.location.search:''}#${hash}`
  return <section aria-label="How did it go?" className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-md rounded-2xl border border-slate-300 bg-white p-4 text-slate-800 shadow-xl sm:left-auto sm:right-5 sm:mx-0">
    <div className="flex items-start justify-between gap-2">
      <div role="status" className="min-w-0 pt-1">
        <p className="line-clamp-2 break-words font-bold text-[#19352d]">{helped?'Glad to hear it!':`Did ${contact.name} help you?`}</p>
        {helped&&<p className="mt-1 text-sm">A few words can help the next neighbor choose. You need a free account to post a review.</p>}
      </div>
      <button type="button" onClick={close} aria-label="Close this question" className="-mr-2 -mt-2 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-slate-600 focus-visible:outline focus-visible:outline-2"><span aria-hidden="true">✕</span></button>
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      {helped
        ? <a href={target('write-review')} onClick={close} className={`${button} bg-[#19352d] text-white`}>Write a review</a>
        : <>
          <button type="button" onClick={()=>{answered();setHelped(true);void sendListingFeedback(contact.id,'helpful')}} className={`${button} bg-[#19352d] text-white`}>Yes</button>
          <a href={target('listing-problem')} onClick={close} className={`${button} border border-slate-300`} aria-label="No, tell us what was wrong">No</a>
        </>}
      <button type="button" onClick={close} className={`${button} border border-slate-300`}>Not now</button>
    </div>
  </section>
}
