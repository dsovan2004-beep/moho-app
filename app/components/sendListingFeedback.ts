import type {FeedbackAnswer} from '@/lib/local-feedback'
import {closeFollowUp} from '@/lib/contact-follow-up'
export const FEEDBACK_SENT='moho-feedback-sent'
export const feedbackKey=(businessId:string)=>`moho-feedback-${businessId}`
export const isTestVisit=()=>new URLSearchParams(window.location.search).get('measurement')==='test'
export async function sendListingFeedback(businessId:string,answer:FeedbackAnswer) {
  try {
    const res=await fetch('/api/listing-feedback',{method:'POST',credentials:'omit',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({businessId,answer,test:isTestVisit()})})
    if(!res.ok)return false
    // Remember it in this tab, so neither the listing nor the follow-up asks again.
    try {sessionStorage.setItem(feedbackKey(businessId),answer);closeFollowUp(sessionStorage,businessId)} catch {/* Storage can be blocked. */}
    window.dispatchEvent(new Event(FEEDBACK_SENT))
    return true
  } catch {return false}
}
