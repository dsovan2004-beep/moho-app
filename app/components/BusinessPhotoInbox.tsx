'use client'
import {useCallback,useEffect,useState} from 'react'
import {getSupabaseClient} from '@/lib/supabase'
import type {BusinessPhoto} from '@/lib/business-photos'
import BusinessPhotoPreview from './BusinessPhotoPreview'
import AdminBusinessPhotoIntake from './AdminBusinessPhotoIntake'

function ReviewPhoto({photo,onReviewed}:{photo:BusinessPhoto;onReviewed:()=>void}){
 const logo=photo.purpose==='logo'
 const [note,setNote]=useState(''),[checked,setChecked]=useState(false),[viewed,setViewed]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('')
 async function review(decision:'approve'|'reject'){
  setBusy(true);setError('')
  try{
   if(note.trim().length<10)throw new Error('Add a review note of at least 10 characters.')
   if(decision==='approve'&&(!viewed||!checked))throw new Error('Inspect the loaded photo and confirm the rights and context checks.')
   const result=await getSupabaseClient().rpc('review_business_photo',{pid:photo.id,decision,note:note.trim(),rights_checked:viewed&&checked})
   if(result.error||result.data!==photo.id)throw new Error(result.error?.message||'Decision could not be confirmed.')
   onReviewed()
  }catch(e){setError(e instanceof Error?e.message:'Review failed. Please retry.')}finally{setBusy(false)}
 }
 return <article className="rounded-xl border bg-white p-4 space-y-3">
  <a href={`/business/${photo.business_id}`} target="_blank" rel="noopener noreferrer" className="underline font-semibold">Open listing for context ↗</a>
  <p className="text-xs text-slate-500 break-all">Photo reference: {photo.id}</p>
  <BusinessPhotoPreview path={photo.object_path} caption={photo.caption} onLoaded={()=>setViewed(true)}/>
  {logo&&<p className="rounded-lg bg-amber-50 p-3 text-sm"><strong>Business logo.</strong> Approving shows it at the top of the listing in place of the category icon and any earlier logo. It is not added to the gallery.</p>}
  <p className="font-medium">{photo.caption}</p><p className="text-sm">Photo credit: {photo.credit}</p>
  <details className="text-sm"><summary className="min-h-11 cursor-pointer py-3">Recorded publication permission</summary><p>{photo.permission_text}</p>{photo.intake_kind==='admin_on_behalf'&&<p className="mt-2 whitespace-pre-wrap break-words">Admin intake evidence: {photo.permission_evidence}</p>}<p className="text-slate-500 mt-2">Confirmed {new Date(photo.permission_granted_at).toLocaleString()}</p></details>
  <label className="flex gap-3 text-sm"><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)} className="h-5 w-5 shrink-0"/>I inspected the photo, its relevance to this business, photographer credit and permission, and checked for private customer information. This does not verify location, capture date or workmanship.</label>
  <label className="block text-sm">Review note (10–2,000 characters)<textarea value={note} onChange={e=>setNote(e.target.value)} minLength={10} maxLength={2000} className="mt-1 block w-full min-h-24 border rounded-xl p-3"/></label>
  {error&&<p role="alert" className="text-red-700 text-sm break-words">{error}</p>}
  <div className="flex flex-wrap gap-3"><button disabled={busy||!viewed||!checked} onClick={()=>void review('approve')} className="min-h-11 rounded-xl bg-emerald-800 text-white px-4 font-semibold disabled:opacity-50">Approve & publish {logo?'logo':'photo'}</button><button disabled={busy} onClick={()=>void review('reject')} className="min-h-11 rounded-xl border px-4 disabled:opacity-50">Reject with note</button></div>
 </article>
}
export default function BusinessPhotoInbox(){
 const [photos,setPhotos]=useState<BusinessPhoto[]>([]),[incomplete,setIncomplete]=useState<BusinessPhoto[]>([]),[loading,setLoading]=useState(true),[error,setError]=useState(''),[notice,setNotice]=useState('')
 const load=useCallback(async()=>{setLoading(true);setError('');try{
  const admin=await getSupabaseClient().rpc('is_directory_admin')
  if(admin.error||admin.data!==true)throw new Error('Admin access required.')
  const result=await getSupabaseClient().from('business_photo_submissions').select('*').eq('status','pending').order('submitted_at').limit(20)
  if(result.error)throw result.error
  setPhotos(result.data??[])
  const account=await getSupabaseClient().auth.getUser()
  if(!account.data.user)throw new Error('Sign in required.')
  const drafts=await getSupabaseClient().from('business_photo_submissions').select('*').eq('status','uploading').eq('submitted_by',account.data.user.id).eq('intake_kind','admin_on_behalf').order('created_at').limit(20)
  if(drafts.error)throw drafts.error
  setIncomplete(drafts.data??[])
 }catch{setError('Photo review queue could not be loaded. Retry using Refresh.')}finally{setLoading(false)}},[])
 useEffect(()=>{void load()},[load])
 return <section aria-labelledby="business-photo-queue" className="mb-8 rounded-2xl border bg-slate-50 p-4 sm:p-6 space-y-4">
  <div className="flex flex-wrap items-center justify-between gap-3"><h2 id="business-photo-queue" className="text-xl font-bold">Business photo review</h2><button onClick={()=>void load()} disabled={loading} className="min-h-11 rounded-xl border bg-white px-4 disabled:opacity-50">Refresh photos</button></div>
  <p className="text-sm text-slate-600">Private photo and logo submissions from approved owners or explicit admin intake. Showing up to 20 oldest pending photos. An admin’s own owner-claim submission needs another reviewer; admin intake on behalf of a photo owner requires recorded permission and a saved review decision.</p>
  <AdminBusinessPhotoIntake onSubmitted={()=>void load()}/>
  {!loading&&!error&&incomplete.length>0&&<details className="rounded-xl border bg-white p-4"><summary className="min-h-11 py-3 cursor-pointer font-semibold">Your incomplete admin uploads ({incomplete.length})</summary><p className="text-sm mb-3">These have not reached review or publication. Discard a reservation to free its pending slot; private history remains.</p>{incomplete.map(p=><article key={p.id} className="border-t py-3 space-y-2"><p className="text-sm">{p.caption}</p><p className="text-xs break-all">Reference: {p.id}</p><button className="min-h-11 border rounded-xl px-4 text-sm" onClick={async()=>{if(!window.confirm('Discard this incomplete upload reservation?'))return;setError('');try{const r=await getSupabaseClient().rpc('withdraw_business_photo',{pid:p.id});if(r.error||r.data!==p.id)throw new Error('Discard failed. Refresh and retry.');setNotice('Incomplete upload discarded.');await load()}catch(e){setError(e instanceof Error?e.message:'Discard failed.')}}}>Discard incomplete upload</button></article>)}</details>}
  {loading&&<p role="status">Loading photo submissions…</p>}{error&&<p role="alert" className="text-red-700">{error}</p>}{notice&&<p role="status" className="text-emerald-800">{notice}</p>}
  {!loading&&!error&&!photos.length&&<p className="text-sm">No photos awaiting review.</p>}
  {!loading&&!error&&photos.map(p=><ReviewPhoto key={p.id} photo={p} onReviewed={()=>{setNotice('Photo decision saved.');void load()}}/>)}
 </section>
}
