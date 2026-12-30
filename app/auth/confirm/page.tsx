'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { forgetReturn, recallReturn, safeReturnTo } from '@/lib/auth-return'
import { readEmailLink } from '@/lib/email-link'
import { getSupabaseClient } from '@/lib/supabase'

type EmailLink = ReturnType<typeof readEmailLink>

// The one-time link is only used when the person presses the button, because mail
// scanners open links by themselves and would use it up.
export default function EmailLinkPage() {
  const router = useRouter()
  const [link, setLink] = useState<EmailLink | undefined>()
  const [state, setState] = useState<'ready' | 'working' | 'expired' | 'failed'>('ready')

  useEffect(() => {
    const found = readEmailLink(window.location.search)
    if (found) window.history.replaceState(null, '', '/auth/confirm')
    setLink(current => found ?? current ?? null)
  }, [])

  async function finish() {
    if (!link) return
    setState('working')
    try {
      const { error } = await getSupabaseClient().auth.verifyOtp({ token_hash: link.tokenHash, type: link.type })
      if (error) {
        setState(error.code === 'otp_expired' || error.status === 403 ? 'expired' : 'failed')
        return
      }
      if (link.type === 'recovery') { router.replace('/reset-password'); return }
      const next = safeReturnTo(recallReturn(window.sessionStorage, window.localStorage))
      forgetReturn(window.sessionStorage, window.localStorage)
      router.replace(next)
    } catch { setState('failed') }
  }

  const recovery = link?.type === 'recovery'
  const unusable = link === null || state === 'expired'
  return <div className="mx-auto max-w-md px-4 py-12">
    <h1 className="text-2xl font-bold text-gray-900">{unusable ? 'This link can’t be used' : recovery ? 'Choose a new password' : 'Confirm your email'}</h1>
    {link === undefined && <p role="status" className="mt-4 text-sm text-gray-600">Checking your link…</p>}
    {unusable && <div role="alert" className="mt-4 space-y-3 text-sm text-gray-700">
      <p>It has expired, was already used, or is incomplete.</p>
      <p>Confirming your email? <Link href="/login" className="font-semibold underline">Sign in</Link>, and you can ask for a new link there if you need one.</p>
      <p>Changing your password? <Link href="/forgot-password" className="font-semibold underline">Ask for a new link</Link>.</p>
    </div>}
    {link && !unusable && <div className="mt-4 space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-700">{recovery ? 'Press the button to go to the page where you pick a new password.' : 'Press the button to finish joining MoHoLocal.'}</p>
      {state === 'failed' && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">That didn’t go through. Check your connection and try again.</p>}
      <button type="button" onClick={finish} disabled={state === 'working'} className="min-h-11 w-full rounded-xl bg-[#1e3a5f] py-3 text-sm font-bold text-white disabled:opacity-60">
        {state === 'working' ? 'One moment…' : recovery ? 'Continue' : 'Confirm my email'}
      </button>
    </div>}
  </div>
}
