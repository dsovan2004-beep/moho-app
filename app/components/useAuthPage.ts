import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getSupabaseClient } from '@/lib/supabase'
import { safeReturnTo } from '@/lib/auth-return'

// Shared by sign-in and sign-up: people who are already signed in move on, and the buttons work
// again when someone presses Back from Google or Facebook (the browser restores the page as it was).
export function useAuthPage(resetButtons: () => void) {
  const router = useRouter()
  useEffect(() => {
    let active = true
    getSupabaseClient().auth.getSession().then(({ data }) => {
      if (active && data.session) router.replace(safeReturnTo(new URLSearchParams(window.location.search).get('next')))
    })
    function restored(event: PageTransitionEvent) { if (event.persisted) resetButtons() }
    window.addEventListener('pageshow', restored)
    return () => { active = false; window.removeEventListener('pageshow', restored) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
