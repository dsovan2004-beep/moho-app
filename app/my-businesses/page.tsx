'use client'
export const runtime='nodejs'
import {useEffect,useState} from 'react'
import Link from 'next/link'
import {RequestAccount,useRequestAccount} from '@/app/components/RequestAccount'
import ListingNumbers from '@/app/components/ListingNumbers'
import {getSupabaseClient} from '@/lib/supabase'
export default function MyBusinesses(){
 const {user,checking}=useRequestAccount()
 const [list,setList]=useState<{id:string;name:string;city:string}[]>([]),[loading,setLoading]=useState(true),[error,setError]=useState('')
 useEffect(()=>{if(!user)return;let active=true;setLoading(true);setError('')
  async function load(){try{
   const c=getSupabaseClient(), owners=await c.from('business_owners').select('business_id').eq('user_id',user!.id)
   if(owners.error)throw owners.error
   const ids=(owners.data??[]).map(o=>o.business_id)
   const result=ids.length?await c.from('businesses').select('id,name,city').in('id',ids).eq('status','approved').eq('verified',true):{data:[],error:null}
   if(result.error)throw result.error
   if(active)setList(result.data??[])
  }catch{if(active)setError('Your businesses could not be loaded. Refresh to retry.')}finally{if(active)setLoading(false)}}
  void load();return()=>{active=false}
 },[user?.id])
 return <div className="max-w-3xl mx-auto px-4 py-10 space-y-5"><p className="text-sm text-emerald-800 font-semibold">Your business on MoHoLocal</p><h1 className="text-3xl font-bold">Manage your listings</h1><p className="text-slate-600">See how many times your listing was viewed and tapped, and add photos. Every photo stays private until an admin reviews it.</p>
 {checking?<p role="status">Checking your account…</p>:!user?<RequestAccount returnTo="/my-businesses"/>:<>
 {loading&&<p role="status">Loading your listings…</p>}{error&&<p role="alert" className="text-red-700">{error}</p>}
 {!loading&&!error&&!list.length&&<div className="rounded-2xl border bg-white p-6 space-y-3"><h2 className="font-semibold">No approved, published ownership yet</h2><p>Find your listing and request a claim. Submitting business details or photos by email does not assign ownership.</p><Link className="inline-flex min-h-11 items-center underline" href="/directory">Find your listing to claim →</Link><br/><Link className="underline" href="/my-requests">Check claim status</Link></div>}
 {list.map(b=><article key={b.id} className="rounded-2xl border bg-white p-5"><h2 className="text-lg font-semibold">{b.name}</h2><p className="text-sm text-slate-500">{b.city}</p><ListingNumbers businessId={b.id} name={b.name}/><div className="mt-2 flex flex-wrap gap-x-6"><Link className="inline-flex min-h-11 items-center font-semibold text-emerald-800 underline" href={`/my-businesses/${b.id}`}>Manage photos →</Link><Link className="inline-flex min-h-11 items-center font-semibold text-emerald-800 underline" href={`/listing-badge/${b.id}`}>Get website badge →</Link></div></article>)}</>}
 <Link className="inline-flex min-h-11 items-center underline" href="/my-requests">My business requests</Link></div>
}
