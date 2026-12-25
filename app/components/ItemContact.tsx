'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { petAction, petActivity } from '@/lib/pet-social'
import type { OwnPetReport } from './PetStatusControls'
import ItemReportControls from './ItemReportControls'
import { useRequestAccount } from './RequestAccount'

// Items have no public replies on purpose: a reply could give away what proves ownership.
export default function ItemContact({ reportId, status }: { reportId: string; status: string }) {
  const router = useRouter()
  const { user, checking } = useRequestAccount()
  const [canMessage, setCanMessage] = useState<boolean | null>(null)
  const [own, setOwn] = useState<OwnPetReport | null>(null)
  const [refresh, setRefresh] = useState(0)
  const [name, setName] = useState('Neighbor')
  const [body, setBody] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    setCanMessage(null); setOwn(null); setError('')
    if (!user) return
    let active = true
    Promise.all([petAction('context', { pet_id: reportId }), petActivity('my_reports') as Promise<OwnPetReport[]>])
      .then(([context, reports]) => { if (active) { setCanMessage(context.can_message_reporter === true); setOwn(reports.find(report => report.id === reportId) ?? null) } })
      .catch(() => { if (active) setError('This could not load. Please refresh the page.') })
    return () => { active = false }
  }, [user?.id, reportId, refresh])

  async function send(event: React.FormEvent) {
    event.preventDefault()
    if (busy) return
    setBusy(true); setError('')
    try {
      const chat = await petAction('start_chat', { pet_id: reportId, body, display_name: name })
      router.push(`/messages?conversation=${encodeURIComponent(String(chat.conversation_id))}`)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Your message was not sent. Please try again.')
      setBusy(false)
    }
  }

  if (own) return <ItemReportControls key={own.status_revision} report={own} onSaved={next => { if (next === 'archived') router.push('/my-pet-reports'); else { setRefresh(n => n + 1); router.refresh() } }} />
  if (status === 'reunited') return null
  const found = status === 'found'
  const heading = found ? 'Is this yours?' : 'Did you find it?'
  return <section className="mt-6 rounded-2xl border-2 border-[#19352d] bg-white p-5" aria-labelledby="item-contact">
    <h2 id="item-contact" className="text-xl font-bold text-[#19352d]">{heading}</h2>
    <p className="mt-2 text-slate-700">{found ? 'Tell the finder something only the owner would know. Never send a photo of your ID or card.' : 'Tell the owner where you found it. Ask them to describe it before you say more.'}</p>
    {checking ? null : !user ? <Link href={`/login?next=${encodeURIComponent(`/lost-items/${reportId}`)}`} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-[#19352d] px-5 py-2 font-semibold text-white">Sign in to send a private message</Link>
      : canMessage ? <form onSubmit={send} className="mt-4 space-y-3">
        <label className="block font-semibold">Name to show<input value={name} onChange={e => setName(e.target.value)} required minLength={2} maxLength={40} className="mt-1 block w-full max-w-sm rounded-lg border border-slate-300 p-3 font-normal" /></label>
        <label className="block font-semibold">Private message<textarea value={body} onChange={e => setBody(e.target.value)} required maxLength={3000} rows={3} className="mt-1 block w-full rounded-lg border border-slate-300 p-3 font-normal" /></label>
        <button disabled={busy || !body.trim() || name.trim().length < 2} className="min-h-11 rounded-xl bg-[#19352d] px-5 py-2 font-semibold text-white disabled:opacity-50">{busy ? 'Sending…' : 'Send private message'}</button>
        <p className="text-sm text-slate-600">Only the two of you can read it, unless one of you reports a message to us.</p>
      </form> : canMessage === false && <p className="mt-3 text-slate-700">Messages aren’t available for this report.</p>}
    {error && <p role="alert" className="mt-3 text-red-800">{error}</p>}
  </section>
}
