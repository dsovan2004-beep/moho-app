import {readRequest,RequestError} from '@/lib/directory-requests'
import {directoryMetric} from '@/lib/directory-metrics'
import {getSupabaseClient} from '@/lib/supabase'
export const runtime='nodejs'
export const dynamic='force-dynamic'
export async function POST(request:Request) {
  const reply=(status:number)=>new Response(null,{status,headers:{'Cache-Control':'no-store'}})
  try {
    const event=directoryMetric(await readRequest(request))
    if(!event)return reply(400)
    const supabase=getSupabaseClient()
    const {data,error}=await supabase.from('businesses').select('id')
      .eq('id',event.businessId).eq('status','approved').eq('verified',true).maybeSingle()
    if(error)return reply(503)
    if(!data)return reply(404)
    // Existing private Worker observability only. Never log the submitted body,
    // destination, search text, headers, account, IP or exception details here.
    console.info({kind:'directory_interaction',version:1,...event})
    // Tests stay out of saved totals. A failed save must not look like a failed visit;
    // the short-lived log record above remains.
    if(!event.test) {
      const saved=await supabase.rpc('record_directory_interaction',{p_business:event.businessId,p_city:event.city,p_event:event.event})
      if(saved.error)console.warn({kind:'directory_interaction_save_failed',version:1,code:saved.error.code})
    }
    return reply(204)
  } catch(error) {return reply(error instanceof RequestError?error.status:503)}
}
