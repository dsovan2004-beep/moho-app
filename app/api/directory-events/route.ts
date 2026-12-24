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
    const {data,error}=await getSupabaseClient().from('businesses').select('id')
      .eq('id',event.businessId).eq('status','approved').eq('verified',true).maybeSingle()
    if(error)return reply(503)
    if(!data)return reply(404)
    // Existing private Worker observability only. Never log the submitted body,
    // destination, search text, headers, account, IP or exception details here.
    console.info({kind:'directory_interaction',version:1,...event})
    return reply(204)
  } catch(error) {return reply(error instanceof RequestError?error.status:503)}
}
