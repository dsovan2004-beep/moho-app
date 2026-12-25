'use client'

import { useState } from 'react'
import Link from 'next/link'
import { requestPasswordReset } from '@/lib/supabase'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      const { error } = await requestPasswordReset(email.trim())
      if (error) setError(error.status === 429 ? 'Too many requests. Please wait a few minutes and try again.' : 'We could not send the email. Please try again.')
      else setSent(true)
    } catch { setError('We could not send the email. Check your connection and try again.') }
    finally { setSending(false) }
  }

  return <div className="mx-auto max-w-md px-4 py-12">
    <h1 className="text-2xl font-bold text-gray-900">Reset your password</h1>
    {sent ? <div role="status" className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-5 text-sm text-gray-700">
      <p>If <strong className="break-all">{email.trim()}</strong> has a MoHoLocal account, a reset link is on its way.</p>
      <p className="mt-2">Open the link in this same browser. If nothing arrives in a few minutes, check your spam folder.</p>
    </div> : <form onSubmit={handleSubmit} className="mt-4 space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-600">Enter your account email and we’ll send you a link to choose a new password.</p>
      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">Email</label>
        <input id="email" type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)}
          className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-base text-gray-900" />
      </div>
      <button type="submit" disabled={sending} className="min-h-11 w-full rounded-xl bg-[#1e3a5f] py-3 text-sm font-bold text-white disabled:opacity-60">
        {sending ? 'Sending…' : 'Send reset link'}
      </button>
    </form>}
    <p className="mt-6 text-sm"><Link href="/login" className="font-semibold text-[#1e3a5f] underline">Back to sign in</Link></p>
  </div>
}
