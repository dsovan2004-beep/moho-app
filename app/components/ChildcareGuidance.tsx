import React from 'react'
import Link from 'next/link'
import {isChildcareService} from '@/lib/services'
export default function ChildcareGuidance({serviceKey,city}:{serviceKey?:string;city:string}) {
 if(!isChildcareService(serviceKey))return null
 const daycareHref=`/directory?${new URLSearchParams({city,category:'Education',service:'daycare'})}`
 return <section aria-labelledby="childcare-help-heading" className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
  <h2 id="childcare-help-heading" className="text-lg font-bold text-[#19352d]">Find the kind of care your family needs</h2>
  <p className="mt-2 text-sm leading-6 text-slate-700">Babysitting and nanny care are separate from daycare. A daycare listing does not establish that a provider visits your home or offers occasional sitting. Confirm the care location, ages, schedule and current availability directly.</p>
  <p className="mt-2 text-sm leading-6 text-slate-600">A MoHoLocal website check covers only the stated public information. It does not verify caregiver background checks, CPR or first-aid training, licensing or suitability for your child.</p>
  <div className="mt-3 flex flex-col items-start gap-1">
   {serviceKey!=='daycare'&&<Link href={daycareHref} className="inline-flex min-h-11 items-center text-sm font-semibold text-[#19352d] underline underline-offset-4">Need a daycare instead? Browse daycare →</Link>}
   <a href="https://frcsj.org/choosing-care/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#19352d] underline underline-offset-4">San Joaquin County child care referral help ↗</a>
   <a href="https://www.cdss.ca.gov/inforesources/child-care-licensing/resources-for-parents" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#19352d] underline underline-offset-4">California parent resources and facility checks ↗</a>
  </div>
  <details className="mt-2 border-t border-slate-200">
   <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-[#19352d]">What to ask before arranging care</summary>
   <p className="pb-3 text-sm leading-6 text-slate-700">Discuss experience with your child’s age, references, current training, the full cost and cancellation terms. For facility-based care, review current licensing and inspection information. Keep your child’s details, home access and family schedule private.</p>
  </details>
 </section>
}
