'use client'
import {useEffect,useState} from 'react'
import {getSupabaseClient} from '@/lib/supabase'
import {BUSINESS_PHOTO_BUCKET} from '@/lib/business-photos'
export default function BusinessPhotoPreview({path,caption,onLoaded}:{path:string;caption:string;onLoaded?:()=>void}) {
  const [src,setSrc]=useState(''), [failed,setFailed]=useState(false)
  useEffect(()=>{
    let active=true, url=''
    setSrc('');setFailed(false)
    getSupabaseClient().storage.from(BUSINESS_PHOTO_BUCKET).download(path).then(({data,error})=>{
      if(!active)return
      if(error||!data){setFailed(true);return}
      url=URL.createObjectURL(data);setSrc(url)
    }).catch(()=>{if(active)setFailed(true)})
    return()=>{active=false;if(url)URL.revokeObjectURL(url)}
  },[path])
  return failed?<p role="alert" className="text-sm text-red-700">Preview unavailable. Do not approve until the photo can be inspected.</p>:src?
    <img src={src} alt={caption} onLoad={onLoaded} onError={()=>setFailed(true)} className="w-full max-h-80 rounded-xl object-contain bg-slate-100"/>:
    <p role="status" className="text-sm text-slate-500">Loading private preview…</p>
}
