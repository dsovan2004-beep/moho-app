'use client'

import { useState } from 'react'
import { reviewBusiness, type BusinessDecision } from '@/lib/review-business'

const LABELS: Record<BusinessDecision, string> = { approve: 'Approve', reject: 'Reject', unpublish: 'Unpublish' }

interface Props {
  id: string; name: string; action: BusinessDecision
  onSaved: () => void; onCancel: () => void
}

export default function BusinessDecisionForm({ id, name, action, onSaved, onCancel }: Props) {
  const [note, setNote] = useState('')
  const [evidence, setEvidence] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const ready = note.trim().length >= 10 && (action !== 'approve' || /^https?:\/\/\S+$/.test(evidence.trim()))

  async function save(event: React.FormEvent) {
    event.preventDefault()
    if (!ready || busy) return
    setBusy(true); setError('')
    try {
      await reviewBusiness(id, action, note, evidence)
      onSaved()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Review failed. Please retry.')
      setBusy(false)
    }
  }

  return <form onSubmit={save} aria-label={`${LABELS[action]} ${name}`} className="w-full mt-4 border-t border-gray-100 pt-4 space-y-3">
    <label className="block text-sm">What you checked, or the reason (at least 10 characters)
      <textarea autoFocus value={note} onChange={e => setNote(e.target.value)} maxLength={2000} className="block w-full border rounded-lg p-2" />
    </label>
    {action === 'approve' && <label className="block text-sm">Public business website or official registry URL
      <input type="url" value={evidence} onChange={e => setEvidence(e.target.value)} maxLength={2048} className="block w-full border rounded-lg p-2" />
    </label>}
    {error && <p role="alert" className="text-red-700 text-sm">{error}</p>}
    <div className="flex gap-3">
      <button type="submit" disabled={!ready || busy} className="bg-blue-900 text-white text-sm px-4 py-2 rounded-lg disabled:opacity-40">{busy ? 'Saving…' : `Save: ${LABELS[action].toLowerCase()} ${name}`}</button>
      <button type="button" onClick={onCancel} disabled={busy} className="border text-sm px-4 py-2 rounded-lg">Cancel</button>
    </div>
  </form>
}
