'use client'

import { useRef, useState } from 'react'
import { BADGE_STYLES, BADGE_TEXT, badgeCode, type BadgeStyle } from '@/lib/listing-badge'
import { businessShareUrl } from '@/lib/share-links'
import { useShareFeedback } from './useShareFeedback'

const button = 'inline-flex min-h-11 w-full items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto'

export default function ListingBadge({ businessId }: { businessId: string }) {
  const [style, setStyle] = useState<BadgeStyle>('dark')
  const code = badgeCode(businessId, style)
  const url = businessShareUrl(businessId)
  const feedback = useShareFeedback(`${businessId}-${style}`)
  const codeField = useRef<HTMLTextAreaElement>(null)
  const linkField = useRef<HTMLInputElement>(null)
  if (!code || !url) return null
  const field = feedback.manual === 'code' ? codeField : linkField

  return <div className="space-y-6">
    <section aria-labelledby="badge-look" className="rounded-2xl border border-slate-200 bg-white p-5">
      <fieldset>
        <legend id="badge-look" className="text-lg font-bold text-[#18324f]">Pick a look</legend>
        <div className="mt-2 flex flex-wrap gap-x-6">{(Object.keys(BADGE_STYLES) as BadgeStyle[]).map(key => <label key={key} className="flex min-h-11 items-center gap-2 text-sm text-slate-800">
          <input type="radio" name="badge-style" checked={style === key} onChange={() => setStyle(key)} className="h-5 w-5" />{BADGE_STYLES[key].label}
        </label>)}</div>
      </fieldset>
      <div className="mt-3 flex justify-center rounded-xl bg-slate-100 px-3 py-8" dangerouslySetInnerHTML={{ __html: code }} />
      <p className="mt-2 text-xs text-slate-600">This is the real badge. It opens your MoHoLocal page.</p>
    </section>

    <section aria-labelledby="badge-code" className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 id="badge-code" className="text-lg font-bold text-[#18324f]">Copy the code</h2>
      <p className="mt-1 text-sm leading-relaxed text-slate-700">Paste it where your website accepts HTML, such as an embed or custom code block. The bottom of the page works well.</p>
      <button type="button" disabled={feedback.busy} onClick={() => void feedback.copy(code, 'code')} className={`${button} mt-3 bg-[#19352d] text-white`}>{feedback.action === 'code' ? 'Copying…' : 'Copy badge code'}</button>
      <label htmlFor="badge-code-text" className="mt-4 block text-xs font-semibold text-slate-700">Badge code</label>
      <textarea ref={codeField} id="badge-code-text" readOnly rows={6} value={code} spellCheck={false} onFocus={event => event.currentTarget.select()} className="mt-1 w-full min-w-0 break-all rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-base text-slate-900 sm:text-xs" />
    </section>

    <section aria-labelledby="badge-picture" className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 id="badge-picture" className="text-lg font-bold text-[#18324f]">Or use a picture</h2>
      <p className="mt-1 text-sm leading-relaxed text-slate-700">If your website builder does not take code, add the picture and link it to your page. Describe it as “{BADGE_TEXT}”. If the builder offers a “nofollow” choice for the link, turn it on.</p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <a href={BADGE_STYLES[style].image} download className={`${button} border border-slate-400 text-[#18324f]`}>Download {BADGE_STYLES[style].label.toLowerCase()} picture</a>
        <button type="button" disabled={feedback.busy} onClick={() => void feedback.copy(url, 'link')} className={`${button} border border-slate-400 text-[#18324f]`}>{feedback.action === 'link' ? 'Copying…' : 'Copy page link'}</button>
      </div>
      <label htmlFor="badge-link" className="mt-4 block text-xs font-semibold text-slate-700">Your MoHoLocal page</label>
      <input ref={linkField} id="badge-link" readOnly value={url} onFocus={event => event.currentTarget.select()} className="mt-1 min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-base text-slate-900 sm:text-sm" />
    </section>

    <div className={feedback.message ? 'sticky bottom-20 rounded-xl bg-[#19352d] p-4 text-sm text-white shadow-lg md:bottom-4' : ''}>
      <p role="status" aria-atomic="true"><span key={feedback.attempt}>{feedback.message}</span></p>
      {feedback.manual && <button type="button" onClick={() => { field.current?.focus(); field.current?.select() }} className={`${button} mt-2 border border-white/60`}>Select {feedback.manual}</button>}
    </div>
  </div>
}
