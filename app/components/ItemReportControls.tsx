'use client'
import { useState } from 'react'
import { petActivity, socialDate } from '@/lib/pet-social'
import type { OwnPetReport } from './PetStatusControls'

const button = 'min-h-11 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold disabled:opacity-50'

export default function ItemReportControls({ report, onSaved }: { report: OwnPetReport; onSaved: (status: string) => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const open = report.status === 'lost' || report.status === 'found'
  async function save(status: string) {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await petActivity('report_status', { pet_id: report.id, status, revision: report.status_revision })
      onSaved(status)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'This update could not be saved.')
    } finally { setBusy(false) }
  }
  return <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
    <h3 className="font-semibold">Update your report</h3>
    {report.under_review ? <p className="mt-2 text-sm">Under review. You can’t change it until that is done.</p> : <>
      <p className="mt-2 text-sm text-slate-600">{report.status === 'archived' ? 'This report is hidden.' : report.expired ? 'This report has expired and is hidden.' : `On the site until ${socialDate(report.expires_at)}.`}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {open && !report.expired && <>
          <button disabled={busy} onClick={() => void save('reunited')} className="min-h-11 rounded-lg bg-[#19352d] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">It was returned</button>
          <button disabled={busy} onClick={() => void save(report.status)} className={button}>Keep it up 30 more days</button>
        </>}
        {(!open || report.expired) && <>
          <button disabled={busy} onClick={() => void save('lost')} className={button}>Show again as lost</button>
          <button disabled={busy} onClick={() => void save('found')} className={button}>Show again as found</button>
        </>}
        {report.status !== 'archived' && !report.expired && <button disabled={busy} onClick={() => void save('archived')} className={button}>Hide my report</button>}
      </div>
    </>}
    {error && <p role="alert" className="mt-3 text-sm text-red-800">{error}</p>}
  </div>
}
