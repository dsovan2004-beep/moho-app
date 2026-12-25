'use client'
export const runtime='nodejs'
import {useCallback,useEffect,useRef,useState} from 'react'
import {useParams} from 'next/navigation'
import Link from 'next/link'
import {RequestAccount,useRequestAccount} from '@/app/components/RequestAccount'
import BusinessPhotoPreview from '@/app/components/BusinessPhotoPreview'
import {getSupabaseClient} from '@/lib/supabase'
import {UUID} from '@/lib/directory-requests'
import {BUSINESS_LOGO_PERMISSION,BUSINESS_PHOTO_BUCKET,BUSINESS_PHOTO_PERMISSION,BUSINESS_PHOTO_STATUSES,businessLogoCaption,checkBusinessLogoFiles,checkBusinessPhotoFiles,prepareBusinessPhoto,type BusinessPhoto,type BusinessPhotoPurpose} from '@/lib/business-photos'

interface Selection {id:string;blob:Blob;preview:string;caption:string;uploaded:boolean;done:boolean}
export default function BusinessPhotos(){
 const {id}=useParams<{id:string}>(),{user,checking}=useRequestAccount()
 const [business,setBusiness]=useState<{id:string;name:string}|null>(null),[owned,setOwned]=useState(false),[loading,setLoading]=useState(true)
 const [photos,setPhotos]=useState<BusinessPhoto[]>([]),[selected,setSelected]=useState<Selection[]>([]),[credit,setCredit]=useState(''),[permission,setPermission]=useState(false)
 const [error,setError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[locked,setLocked]=useState(false),[progress,setProgress]=useState('')
 const [purpose,setPurpose]=useState<BusinessPhotoPurpose>('gallery'),logo=purpose==='logo'
 const selections=useRef<Selection[]>([])
 useEffect(()=>()=>{for(const p of selections.current)URL.revokeObjectURL(p.preview)},[])
 const load=useCallback(async()=>{
  if(!user)return
  const c=getSupabaseClient()
  const owner=await c.from('business_owners').select('business_id').eq('business_id',id).eq('user_id',user.id).maybeSingle()
  if(owner.error)throw new Error('Ownership could not be checked. Refresh to retry.')
  setOwned(!!owner.data)
  const [listing,history]=await Promise.all([
   c.from('businesses').select('id,name').eq('id',id).eq('status','approved').eq('verified',true).maybeSingle(),
   c.from('business_photo_submissions').select('*').eq('business_id',id).eq('submitted_by',user.id).order('created_at',{ascending:false}).limit(100),
  ])
  if(listing.error||history.error)throw new Error('Photos could not be loaded. Refresh to retry.')
  setBusiness(listing.data);setPhotos(history.data??[])
  if(listing.data)setCredit(v=>v||listing.data!.name)
 },[id,user?.id])
 useEffect(()=>{if(!user)return;setLoading(true);load().catch(e=>setError(e.message)).finally(()=>setLoading(false))},[load,user?.id])
 function changePurpose(next:BusinessPhotoPurpose){for(const p of selections.current)URL.revokeObjectURL(p.preview);selections.current=[];setSelected([]);setPermission(false);setError('');setNotice('');setPurpose(next)}
 async function choose(files:File[]){
  setBusy(true);setError('');setNotice('')
  const next:Selection[]=[]
  try{(logo?checkBusinessLogoFiles:checkBusinessPhotoFiles)(files)
   for(let i=0;i<files.length;i++){
    setProgress(logo?'Preparing logo…':`Preparing photo ${i+1} of ${files.length}…`)
    const blob=await prepareBusinessPhoto(files[i],purpose);next.push({id:crypto.randomUUID(),blob,preview:URL.createObjectURL(blob),caption:logo&&business?businessLogoCaption(business.name):'',uploaded:false,done:false})
   }
   for(const p of selections.current)URL.revokeObjectURL(p.preview)
   selections.current=next;setSelected(next);setLocked(false)
  }catch(e){for(const p of next)URL.revokeObjectURL(p.preview);setError(e instanceof Error?e.message:'These photos could not be prepared.')}
  finally{setBusy(false);setProgress('')}
 }
 async function submit(e:React.FormEvent){
  e.preventDefault();setError('');setNotice('')
  if(!permission||!selected.length||credit.trim().length<2||selected.some(p=>p.caption.trim().length<5)){setError('Describe every photo, enter its credit and confirm publication permission.');return}
  setBusy(true);setLocked(true)
  const c=getSupabaseClient()
  try{
   for(let i=0;i<selections.current.length;i++){
    const p=selections.current[i];if(p.done)continue
    setProgress(logo?'Submitting logo…':`Submitting photo ${i+1} of ${selected.length}…`)
    const reserved=await c.rpc(logo?'reserve_business_logo':'reserve_business_photo',{bid:id,pid:p.id,caption:p.caption.trim(),credit:credit.trim(),permission})
    if(reserved.error||typeof reserved.data!=='string')throw new Error(reserved.error?.message||'Photo could not be reserved.')
    if(!p.uploaded){
     const upload=await c.storage.from(BUSINESS_PHOTO_BUCKET).upload(reserved.data,p.blob,{contentType:'image/jpeg',upsert:false})
     // A lost upload response can be retried safely: exact reserved path, immutable bytes,
     // and the submit RPC independently checks object ownership and type.
     if(upload.error&&upload.error.statusCode!=='409')throw new Error('Upload did not complete. Retry to continue without duplicating saved photos.')
     p.uploaded=true
    }
    const saved=await c.rpc('submit_business_photo',{pid:p.id})
    if(saved.error||saved.data!==p.id)throw new Error(saved.error?.message||'The upload has not been submitted for review. Retry to finish.')
    const receipt=await c.from('business_photo_submissions').select('id,status').eq('id',p.id).single()
    if(receipt.error||!['pending','approved'].includes(receipt.data?.status))throw new Error('Could not confirm submission status. Retry or refresh to check your photo history.')
    p.done=true
   }
   await load()
   const count=selected.length
   for(const p of selections.current)URL.revokeObjectURL(p.preview)
   selections.current=[];setSelected([]);setLocked(false);setPermission(false)
   setNotice(logo?'Logo submitted. Check its status below; it stays private until approved.':`${count} photo${count===1?'':'s'} submitted. Check each status below; photos stay private until approved.`)
  }catch(e){setError(e instanceof Error?e.message:'Submission failed. Retry to continue.');await load().catch(()=>{})}
  finally{setBusy(false);setProgress('')}
 }
 async function withdraw(pid:string){
  if(!window.confirm('Withdraw this photo? A published photo will be removed from your listing.'))return
  setBusy(true);setError('')
  try{const {data,error}=await getSupabaseClient().rpc('withdraw_business_photo',{pid});if(error||data!==pid)throw new Error('Withdrawal was not confirmed. Please retry.');await load();setNotice('Photo withdrawn.')}
  catch(e){setError(e instanceof Error?e.message:'Withdrawal failed.')}finally{setBusy(false)}
 }
 return <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
  <Link className="inline-flex min-h-11 items-center underline" href="/my-businesses">← My businesses</Link>
  <h1 className="text-3xl font-bold">{business?`${business.name} logo and photos`:'Manage listing logo and photos'}</h1>
  <p className="text-slate-600">Upload your own business logo and photos. We review each image, its credit and publication permission before it appears on your listing.</p>
  {error&&<p role="alert" className="rounded-xl bg-red-50 p-4 text-red-800 break-words">{error}</p>}
  {notice&&<p role="status" className="rounded-xl bg-emerald-50 p-4 text-emerald-900">{notice}</p>}
  {checking?<p role="status">Checking your account…</p>:!user?<RequestAccount returnTo={`/my-businesses/${id}`}/>:loading?<p role="status">Loading your listing…</p>:!UUID.test(id)?<p>Invalid listing reference.</p>:!owned||!business?<div className="border rounded-2xl p-5 space-y-3"><p>Photo uploads require approved ownership and a currently published listing.</p><Link className="block underline" href={`/claim-listing/${id}`}>Request ownership review</Link><Link className="block underline" href="/my-requests">Check your claim status</Link></div>:<>
   <Link className="inline-flex min-h-11 items-center underline" href={`/business/${id}`}>View public listing →</Link>
   <Link className="ml-6 inline-flex min-h-11 items-center underline" href={`/listing-badge/${id}`}>Get a badge for your website →</Link>
   <ol className="grid grid-cols-3 gap-2 text-center text-sm" aria-label="Photo submission steps"><li className="rounded-xl bg-emerald-50 p-3">1. Upload & permission</li><li className="rounded-xl bg-slate-100 p-3">2. Admin review</li><li className="rounded-xl bg-slate-100 p-3">3. Publish</li></ol>
   <form onSubmit={submit} className="rounded-2xl border bg-white p-5 space-y-5">
    <fieldset disabled={busy||locked} className="space-y-5 disabled:opacity-70">
     <legend className="text-xl font-semibold mb-3">Add photos or a logo</legend>
     <fieldset className="flex flex-wrap gap-x-6 text-sm"><legend className="font-medium">What are you adding?</legend>{(['gallery','logo'] as const).map(v=><label key={v} className="flex min-h-11 items-center gap-2"><input type="radio" name="owner-photo-purpose" checked={purpose===v} onChange={()=>changePurpose(v)} className="h-5 w-5"/>{v==='logo'?'Business logo':'Gallery photos'}</label>)}</fieldset>
     <label className="block text-sm font-medium">{logo?'Choose your logo':'Choose up to 6 photos'}
      <input type="file" multiple={!logo} accept="image/jpeg,image/png,image/webp" className="mt-2 block min-h-11 w-full min-w-0 border rounded-xl p-2 text-sm" onChange={e=>{const files=Array.from(e.target.files??[]);e.target.value='';if(files.length)void choose(files)}}/>
     </label>
     <p className="text-sm text-slate-500">JPG, PNG or WebP, up to 10 MB each. Photos are resized and location metadata is removed. Don’t include private addresses, documents or people without permission.{logo&&' Blank white margins are trimmed. An approved logo replaces the icon at the top of your listing and any earlier logo.'}</p>
     {selected.map((p,index)=><div key={p.id} className="rounded-xl border p-3 space-y-2"><img src={p.preview} alt={logo?'Selected logo':`Selected photo ${index+1}`} className="max-h-60 w-full object-contain bg-slate-50 rounded-lg"/><label className="block text-sm">Describe {logo?'logo':`photo ${index+1}`} (5–250 characters)<input required minLength={5} maxLength={250} value={p.caption} onChange={e=>{p.caption=e.target.value;setSelected([...selected])}} className="mt-1 block min-h-11 w-full rounded-lg border p-2"/></label></div>)}
     <label className="block text-sm">Photographer or business credit<input required minLength={2} maxLength={160} value={credit} onChange={e=>setCredit(e.target.value)} className="mt-1 block min-h-11 w-full rounded-lg border p-2"/></label>
     <label className="flex gap-3 text-sm leading-6"><input type="checkbox" checked={permission} onChange={e=>setPermission(e.target.checked)} className="mt-1 h-5 w-5 shrink-0" required/>{logo?BUSINESS_LOGO_PERMISSION:BUSINESS_PHOTO_PERMISSION}</label>
    </fieldset>
    {locked&&!busy&&<p className="text-sm">A submission was interrupted. Retry continues these exact photos without duplicating completed submissions. Incomplete reservations can be withdrawn below.</p>}
    <p role="status" aria-live="polite" className="text-sm">{progress}</p>
    <button type="submit" disabled={busy||!selected.length} className="min-h-11 w-full rounded-xl bg-emerald-800 text-white font-semibold p-3 disabled:opacity-50">{busy?'Working…':locked?(logo?'Retry logo':'Retry remaining photos'):logo?'Submit logo for review':'Submit photos for review'}</button>
    {selected.length>0&&<button type="button" disabled={busy} className="min-h-11 w-full rounded-xl border p-3 text-sm disabled:opacity-50" onClick={()=>{if(locked&&!window.confirm('Clear this selection? Saved submissions remain in your history. Withdraw any incomplete reservations below before starting again.'))return;for(const p of selections.current)URL.revokeObjectURL(p.preview);selections.current=[];setSelected([]);setLocked(false);setError('')}}>Clear selection</button>}
   </form>
   <section className="space-y-4"><h2 className="text-2xl font-bold">Your logo and photo submissions</h2><p className="text-sm text-slate-600">Only approved photos are public. A photo review does not verify service quality, location or capture date.</p>
    {!photos.length&&<p>No photos submitted yet.</p>}
    {photos.map(p=><article key={p.id} className="rounded-2xl border bg-white p-4 space-y-3"><p className="font-semibold">{p.purpose==='logo'&&'Logo: '}{BUSINESS_PHOTO_STATUSES[p.status]??p.status}</p><p className="text-xs break-all text-slate-500">Reference: {p.id}</p><p>{p.caption}</p>{p.status!=='uploading'&&<BusinessPhotoPreview path={p.object_path} caption={p.caption}/>}<p className="text-sm">Credit: {p.credit}</p>{p.review_note&&<p className="rounded-lg bg-slate-50 p-3 text-sm">Review note: {p.review_note}</p>}{['uploading','pending','approved'].includes(p.status)&&<button type="button" disabled={busy} onClick={()=>void withdraw(p.id)} className="min-h-11 border rounded-xl px-4 text-sm disabled:opacity-50">Withdraw {p.purpose==='logo'?'logo':'photo'}</button>}</article>)}
   </section>
  </>}
 </div>
}
