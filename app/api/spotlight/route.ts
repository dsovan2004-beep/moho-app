import {getSupabaseClient} from '@/lib/supabase'
import {activeSpotlight,SPOTLIGHTS,spotlightBusinessEligible} from '@/lib/sponsorships'
export const runtime='nodejs'
export const dynamic='force-dynamic'

export async function GET(request:Request) {
  const params=new URL(request.url).searchParams
  const reply=(value:unknown,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store'}})
  if([...params.keys()].some(key=>!['city','category','service'].includes(key)||params.getAll(key).length!==1))return reply({spotlight:null})
  const now=new Date()
  const campaign=activeSpotlight(SPOTLIGHTS,{city:params.get('city')??'',category:params.get('category')??'',serviceKey:params.get('service')??undefined},now)
  if(!campaign)return reply({spotlight:null})
  try {
    const {data,error}=await getSupabaseClient().from('businesses')
      .select('id,name,city,category,status,verified,listing_checks(service_areas,service_tags)')
      .eq('id',campaign.businessId).eq('status','approved').eq('verified',true).single()
    if(error)return reply({spotlight:null},503)
    if(!data||!spotlightBusinessEligible(campaign,data))return reply({spotlight:null})
    // Recheck server time after I/O; public data only, no receipts/customer details.
    const remainingMs=Date.parse(campaign.endsAt)-Date.now()
    if(remainingMs<=0)return reply({spotlight:null})
    return reply({spotlight:{id:campaign.id,city:campaign.city,category:campaign.category,remainingMs,business:{id:data.id,name:data.name}}})
  } catch {return reply({spotlight:null},503)}
}
