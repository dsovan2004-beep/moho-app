'use client'
import {useEffect,useRef,useState} from 'react'
import {getSupabaseClient} from '@/lib/supabase'
import {BUSINESS_PHOTO_BUCKET,businessLogoCaption,businessPhotoTarget,checkBusinessLogoFiles,checkBusinessPhotoFiles,prepareBusinessPhoto,type BusinessPhotoPurpose} from '@/lib/business-photos'
interface Draft{id:string;blob:Blob;preview:string;caption:string;done:boolean;uploaded:boolean}
export default function AdminBusinessPhotoIntake({onSubmitted}:{onSubmitted:()=>void}){
 const [target,setTarget]=useState(''),[listing,setListing]=useState<{id:string;name:string;city:string}|null>(null)
 const [credit,setCredit]=useState(''),[evidence,setEvidence]=useState(''),[permission,setPermission]=useState(false)
 const [drafts,setDrafts]=useState<Draft[]>([]),[busy,setBusy]=useState(false),[locked,setLocked]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('')
 const [purpose,setPurpose]=useState<BusinessPhotoPurpose>('gallery'),logo=purpose==='logo'
 const [checking,setChecking]=useState(false),lookups=useRef(0)
 const current=useRef<Draft[]>([])
 useEffect(()=>()=>{for(const p of current.current)URL.revokeObjectURL(p.preview)},[])
 function describeLogo(caption:string){for(const p of current.current)p.caption=caption;setDrafts([...current.current])}
 // A pasted address is checked at once; an answer for an address since edited is ignored.
 async function selectListing(value:string){const lookup=++lookups.current;setChecking(true);setError('');setNotice('')
  try{const id=businessPhotoTarget(value);if(!id)throw new Error('Enter an exact MoHoLocal business URL or listing UUID.')
   const r=await getSupabaseClient().from('businesses').select('id,name,city').eq('id',id).eq('status','approved').eq('verified',true).maybeSingle()
   if(lookup!==lookups.current)return
   if(r.error||!r.data)throw new Error('Published listing not found. Check the exact listing link.')
   setListing(r.data);setCredit(r.data.name)
   // A logo chosen before the listing takes its description from the listing just confirmed.
   if(logo)describeLogo(businessLogoCaption(r.data.name))
  }catch(e){if(lookup===lookups.current){setListing(null);setError(e instanceof Error?e.message:'Listing unavailable.')}}finally{if(lookup===lookups.current)setChecking(false)}
 }
 function changePurpose(next:BusinessPhotoPurpose){for(const p of current.current)URL.revokeObjectURL(p.preview);current.current=[];setDrafts([]);setPermission(false);setError('');setNotice('');setPurpose(next)}
 async function choose(files:File[]){setBusy(true);setError('');const next:Draft[]=[]
  try{(logo?checkBusinessLogoFiles:checkBusinessPhotoFiles)(files);for(const file of files){const blob=await prepareBusinessPhoto(file,purpose);next.push({id:crypto.randomUUID(),blob,preview:URL.createObjectURL(blob),caption:logo&&listing?businessLogoCaption(listing.name):'',done:false,uploaded:false})}
   for(const p of current.current)URL.revokeObjectURL(p.preview);current.current=next;setDrafts(next)
  }catch(e){for(const p of next)URL.revokeObjectURL(p.preview);setError(e instanceof Error?e.message:'Photo preparation failed.')}finally{setBusy(false)}
 }
 async function submit(e:React.FormEvent){e.preventDefault();if(!listing||!drafts.length||busy)return
  setBusy(true);setError('');setNotice('');setLocked(true)
  try{
   if(!permission||evidence.trim().length<20||credit.trim().length<2||drafts.some(p=>p.caption.trim().length<5))throw new Error('Complete descriptions, credit and owner-permission evidence.')
   const c=getSupabaseClient()
   for(let i=0;i<current.current.length;i++){
    const p=current.current[i];if(p.done)continue;setNotice(logo?'Saving logo privately…':`Saving photo ${i+1} of ${drafts.length} privately…`)
    const reserved=await c.rpc(logo?'reserve_admin_business_logo':'reserve_admin_business_photo',{bid:listing.id,pid:p.id,caption:p.caption.trim(),credit:credit.trim(),evidence:evidence.trim(),permission})
    if(reserved.error||typeof reserved.data!=='string')throw new Error(reserved.error?.message||'Photo reservation failed.')
    if(!p.uploaded){const up=await c.storage.from(BUSINESS_PHOTO_BUCKET).upload(reserved.data,p.blob,{contentType:'image/jpeg',upsert:false});if(up.error&&up.error.statusCode!=='409')throw new Error('Upload incomplete. Retry these exact photos.');p.uploaded=true}
    const saved=await c.rpc('submit_business_photo',{pid:p.id});if(saved.error||saved.data!==p.id)throw new Error(saved.error?.message||'Submission was not confirmed.')
    const receipt=await c.from('business_photo_submissions').select('id,status').eq('id',p.id).single()
    if(receipt.error||!['pending','approved'].includes(receipt.data?.status))throw new Error('Submission receipt unavailable. Retry to confirm.')
    p.done=true
   }
   setNotice(`${logo?'Logo':`${drafts.length} photo${drafts.length===1?'':'s'}`} saved privately for ${listing.name}. Review below before publishing. References: ${drafts.map(p=>p.id).join(', ')}`)
   for(const p of current.current)URL.revokeObjectURL(p.preview);current.current=[];setDrafts([]);setLocked(false);setPermission(false);onSubmitted()
  }catch(e){setNotice('');setError(e instanceof Error?e.message:'Intake failed. Retry to finish.');onSubmitted()}
  finally{setBusy(false)}
 }
 return <details className="rounded-xl border bg-white p-4"><summary className="cursor-pointer min-h-11 py-3 font-semibold">Add owner-authorized photos or logo as admin</summary>
  <p className="text-sm text-slate-600 mb-4">For photos supplied with explicit publication permission. This records admin intake, not ownership or an independent review. Files stay private until a saved review decision.</p>
  <form onSubmit={submit} className="space-y-4">
   <fieldset disabled={busy||locked} className="space-y-4 disabled:opacity-70">
    <label className="block text-sm">Listing URL or UUID<input value={target} onChange={e=>{const value=e.target.value;lookups.current++;setChecking(false);setTarget(value);setListing(null);setError('');if(logo)describeLogo('');setPermission(false);setEvidence('');if(businessPhotoTarget(value))void selectListing(value)}} maxLength={250} className="block w-full border rounded-xl p-3 min-h-11 mt-1"/></label>
    <button type="button" disabled={checking} onClick={()=>void selectListing(target)} className="min-h-11 px-4 rounded-xl border disabled:opacity-50">{checking?'Checking listing…':'Check listing'}</button>
    {listing&&<p className="rounded-lg bg-emerald-50 p-3 text-sm break-words">Selected: <strong>{listing.name}</strong> · {listing.city}<br/>{listing.id}</p>}
    <fieldset className="flex flex-wrap gap-x-6 text-sm"><legend className="font-medium">What are you adding?</legend>{(['gallery','logo'] as const).map(v=><label key={v} className="flex min-h-11 items-center gap-2"><input type="radio" name="admin-photo-purpose" checked={purpose===v} onChange={()=>changePurpose(v)} className="h-5 w-5"/>{v==='logo'?'Business logo':'Gallery photos'}</label>)}</fieldset>
    <label className="block text-sm">{logo?'Business logo (one file)':'Owner-supplied photos (1–6)'}<input type="file" multiple={!logo} accept="image/jpeg,image/png,image/webp" className="mt-1 block min-h-11 min-w-0 w-full border rounded-xl p-2" onChange={e=>{const files=Array.from(e.target.files??[]);e.target.value='';if(files.length)void choose(files)}}/></label>
    <p className="text-xs text-slate-500">Up to 10 MB per original; prepared as JPEG up to 1600px/2 MB with location metadata removed.{logo&&' Blank white margins are trimmed. The approved logo replaces the icon at the top of the listing and any earlier logo; it is not added to the gallery.'}</p>
    {drafts.map((p,i)=><div key={p.id} className="space-y-2"><img src={p.preview} alt={logo?'Selected logo':`Admin-selected photo ${i+1}`} className="w-full max-h-56 object-contain rounded-lg bg-slate-50"/><label className="block text-sm">{logo?'Logo':`Photo ${i+1}`} description<input value={p.caption} onChange={e=>{p.caption=e.target.value;setDrafts([...drafts])}} required minLength={5} maxLength={250} className="block w-full min-h-11 border rounded-xl p-3 mt-1"/></label></div>)}
    <label className="block text-sm">Photographer or business credit<input value={credit} onChange={e=>setCredit(e.target.value)} required minLength={2} maxLength={160} className="block w-full min-h-11 border rounded-xl p-3 mt-1"/></label>
    <label className="block text-sm">Private permission evidence (20–2,000 characters)<textarea value={evidence} onChange={e=>setEvidence(e.target.value)} required minLength={20} maxLength={2000} placeholder="Source, date, sender and permission granted for this listing. No passwords or identity documents." className="block w-full min-h-24 border rounded-xl p-3 mt-1"/></label>
    <label className="flex gap-3 text-sm"><input required type="checkbox" checked={permission} onChange={e=>setPermission(e.target.checked)} className="h-5 w-5 shrink-0"/>I checked explicit permission from the {logo?'business to publish this logo':'photo owner to publish these photos'} on this selected business listing.</label>
   </fieldset>
   {error&&<p role="alert" className="text-red-700 text-sm break-words">{error}</p>}{notice&&<p role="status" className="text-emerald-900 text-sm break-words">{notice}</p>}
   {!locked&&(!listing||!drafts.length)&&<p id="admin-intake-missing" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Before you can save: {[!listing&&'paste the listing link at the top',!drafts.length&&(logo?'choose the logo file':'choose the photos')].filter(Boolean).join(', then ')}.</p>}
   <button type="submit" aria-describedby="admin-intake-missing" disabled={busy||!listing||!drafts.length} className="min-h-11 rounded-xl bg-emerald-800 text-white px-4 disabled:opacity-50">{busy?'Saving privately…':locked?(logo?'Retry logo':'Retry remaining photos'):logo?'Save logo to review queue':'Save photos to review queue'}</button>
   {drafts.length>0&&<button type="button" disabled={busy} className="min-h-11 rounded-xl border px-4 ml-2 disabled:opacity-50" onClick={()=>{if(locked&&!window.confirm('Clear selection? Saved photos remain in review; incomplete reservations remain private.'))return;for(const p of current.current)URL.revokeObjectURL(p.preview);current.current=[];setDrafts([]);setLocked(false);setError('')}}>Clear selection</button>}
  </form>
 </details>
}
