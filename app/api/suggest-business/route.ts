import {readRequest,RequestError} from '@/lib/directory-requests'
import {quickSuggestion} from '@/lib/local-feedback'
import {getSupabaseClient} from '@/lib/supabase'
export const runtime='nodejs'
export const dynamic='force-dynamic'
export async function POST(request:Request) {
  const reply=(status:number)=>new Response(null,{status,headers:{'Cache-Control':'no-store'}})
  try {
    const suggestion=quickSuggestion(await readRequest(request))
    if(!suggestion)return reply(400)
    if(suggestion.test)return reply(204)
    const {error}=await getSupabaseClient().rpc('suggest_missing_business',{p_name:suggestion.name,p_city:suggestion.city,p_service:suggestion.service})
    if(!error)return reply(204)
    if(error.code==='22023')return reply(400)
    if(error.code==='P0001')return reply(429)
    // Never log what the visitor typed.
    console.warn({kind:'quick_suggestion_save_failed',code:error.code})
    return reply(503)
  } catch(error) {return reply(error instanceof RequestError?error.status:503)}
}
