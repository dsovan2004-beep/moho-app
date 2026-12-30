'use client'

import { useEffect, useState } from 'react'
import { isInAppBrowser } from '@/lib/in-app-browser'

export function useInAppBrowser() {
  const [inApp, setInApp] = useState(false)
  useEffect(() => { setInApp(isInAppBrowser(navigator.userAgent)) }, [])
  return inApp
}

export default function GoogleSignInNote() {
  return <p className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
    <strong>Want to use Google?</strong> Google sign-in doesn’t work inside this app. Open the menu (⋯ or ⋮) and choose to open this page in your browser. Or use your email below.
  </p>
}
