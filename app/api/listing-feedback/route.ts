import {readRequest,RequestError} from '@/lib/directory-requests'
import {listingFeedback} from '@/lib/local-feedback'
import {getSupabaseClient} from '@/lib/supabase'
export const runtime='nodejs'
export const dynamic='force-dynamic'
export async function POST(request:Request) {
  const reply=(status:number)=>new Response(null,{status,headers:{'Cache-Control':'no-store'}})
  try {
    const feedback=listingFeedback(await readRequest(request))
    if(!feedback)return reply(400)
    // A marked test proves the route works without adding to what locals told us.
    if(feedback.test)return reply(204)
    const {error}=await getSupabaseClient().rpc('record_listing_feedback',{p_business:feedback.businessId,p_answer:feedback.answer})
    if(!error)return reply(204)
    if(error.code==='22023')return reply(404)
    console.warn({kind:'listing_feedback_save_failed',code:error.code})
    return reply(503)
  } catch(error) {return reply(error instanceof RequestError?error.status:503)}
}
