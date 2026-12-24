import { createClient } from '@supabase/supabase-js'
import { UUID } from '@/lib/directory-requests'
import { BUSINESS_PHOTO_BUCKET, isJpeg } from '@/lib/business-photos'
export const runtime = 'nodejs'
export async function GET(_req: Request, {params}: {params: Promise<{id: string}>}) {
  const {id} = await params
  const headers = {'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"}
  if (!UUID.test(id)) return new Response(null,{status:404,headers})
  try {
    const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{auth:{persistSession:false,autoRefreshToken:false}})
    const {data:path,error} = await client.rpc('business_photo_media',{pid:id})
    if (error) return new Response(null,{status:503,headers})
    if (typeof path !== 'string') return new Response(null,{status:404,headers})
    const photo = await client.storage.from(BUSINESS_PHOTO_BUCKET).download(path)
    if (photo.error || !photo.data || photo.data.size > 2*1024*1024) return new Response(null,{status:404,headers})
    const bytes = new Uint8Array(await photo.data.arrayBuffer())
    if (!isJpeg(bytes)) return new Response(null,{status:404,headers})
    return new Response(bytes,{headers:{...headers,'Content-Type':'image/jpeg'}})
  } catch { return new Response(null,{status:503,headers}) }
}
