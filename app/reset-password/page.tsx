'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getSupabaseClient } from '@/lib/supabase'

export default function ResetPasswordPage() {
  const [ready, setReady] = useState<boolean | null>(null)
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getSupabaseClient().auth.getUser().then(({ data }) => setReady(Boolean(data.user))).catch(() => setReady(false))
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
    if (password !== confirm) { setError('The two passwords do not match.'); return }
    setSaving(true)
    setError('')
    try {
      const { error } = await getSupabaseClient().auth.updateUser({ password })
      if (error) setError(error.message)
      else setDone(true)
    } catch { setError('We could not save your password. Please try again.') }
    finally { setSaving(false) }
  }

  const field = 'w-full rounded-xl border border-gray-300 px-4 py-2.5 text-base text-gray-900'
  return <div className="mx-auto max-w-md px-4 py-12">
    <h1 className="text-2xl font-bold text-gray-900">Choose a new password</h1>
    {ready === null && <p role="status" className="mt-4 text-sm text-gray-600">Checking your reset link…</p>}
    {ready === false && <p className="mt-4 text-sm text-gray-700">This page needs a valid reset link. <Link href="/forgot-password" className="font-semibold underline">Request a new one</Link> and open it in the same browser.</p>}
    {done && <p role="status" className="mt-4 text-sm text-gray-700">Your password is saved and you’re signed in. <Link href="/" className="font-semibold underline">Go to the homepage</Link></p>}
    {ready && !done && <form onSubmit={handleSubmit} className="mt-4 space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-700">New password</label>
        <input id="password" type="password" required minLength={6} autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor="confirm" className="mb-1 block text-sm font-medium text-gray-700">Repeat new password</label>
        <input id="confirm" type="password" required minLength={6} autoComplete="new-password" value={confirm} onChange={e => setConfirm(e.target.value)} className={field} />
      </div>
      <button type="submit" disabled={saving} className="min-h-11 w-full rounded-xl bg-[#1e3a5f] py-3 text-sm font-bold text-white disabled:opacity-60">
        {saving ? 'Saving…' : 'Save new password'}
      </button>
    </form>}
  </div>
}
