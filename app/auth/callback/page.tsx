'use client'

// NOTE: This must be a client component (not a route handler) because Supabase's
// PKCE flow stores the code verifier in localStorage. The code exchange must happen
// on the client side so Supabase can retrieve the verifier and complete the handshake.

export const runtime = 'nodejs'

import { forgetReturn, recallReturn, safeReturnTo } from '@/lib/auth-return'
import { useEffect, useState, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { getSupabaseClient } from '@/lib/supabase'
import { Suspense } from 'react'

function CallbackHandler() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<'loading' | 'error' | 'confirmed'>('loading')
  const [errorMsg, setErrorMsg] = useState('')
  const exchangedCode = useRef<string | null>(null)

  useEffect(() => {
    const returnTo = safeReturnTo(searchParams.get('next') || recallReturn(window.sessionStorage, window.localStorage))
    const code = searchParams.get('code')
    const error = searchParams.get('error')
    const errorDescription = searchParams.get('error_description')

    if (error) {
      setErrorMsg(searchParams.get('error_code') === 'otp_expired'
        ? 'This email link has expired or was already used. If you were confirming your email, try signing in: you can ask for a new link there.'
        : 'Sign-in could not be completed. Please start again in this browser.')
      setStatus('error')
      return
    }

    if (code) {
      if (exchangedCode.current === code) return
      exchangedCode.current = code
      const supabase = getSupabaseClient()
      supabase.auth
        .exchangeCodeForSession(code)
        .then(({ data, error }) => {
          if (error?.name === 'AuthPKCECodeVerifierMissingError') {
            // Only an emailed link can open in a different browser than the one that asked for it.
            // Its address was already accepted by the time it lands here.
            setStatus('confirmed')
          } else if (error) {
            setErrorMsg('If you were confirming your email, it is confirmed: sign in with your email and password. For a password reset, ask for a new link and open it in the same browser. For Google or Facebook, start again.')
            setStatus('error')
          } else {
            forgetReturn(window.sessionStorage, window.localStorage)
            // The emailed reset link often opens in a new tab, so rely on the
            // recovery marker saved with the code, not on this tab's storage.
            const recovery = (data as { redirectType?: string | null }).redirectType === 'recovery'
            router.replace(recovery ? '/reset-password' : returnTo)
          }
        })
    } else {
      // No code — might be a direct visit, just go home
      router.replace(returnTo)
    }
  }, [searchParams, router])

  if (status === 'confirmed') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="text-4xl mb-4" aria-hidden="true">✅</div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">Your email is confirmed</h1>
          <p className="text-sm text-gray-600 mb-6">One last step: sign in with the email and password you chose.</p>
          <a href="/login" className="inline-flex min-h-11 items-center px-6 rounded-xl text-sm font-semibold text-white" style={{ backgroundColor: '#1e3a5f' }}>Sign in</a>
          <p className="mt-6 text-sm text-gray-600">Resetting your password instead? <a href="/forgot-password" className="font-semibold underline">Ask for a new link</a> and open it in this browser.</p>
        </div>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Let’s finish signing in</h2>
          <p className="text-sm text-gray-500 mb-6">{errorMsg || 'Something went wrong. Please try again.'}</p>
          <a
            href="/login"
            className="inline-block px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition"
            style={{ backgroundColor: '#1e3a5f' }}
          >
            Back to Login
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <svg className="animate-spin h-8 w-8 mx-auto mb-4" style={{ color: '#1e3a5f' }} fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <p className="text-sm font-medium" style={{ color: '#1e3a5f' }}>Signing you in…</p>
      </div>
    </div>
  )
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <svg className="animate-spin h-8 w-8" style={{ color: '#1e3a5f' }} fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      </div>
    }>
      <CallbackHandler />
    </Suspense>
  )
}
