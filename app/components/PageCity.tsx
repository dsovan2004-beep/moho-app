'use client'
import { useEffect } from 'react'
import { setPageCity } from '@/lib/page-city'

/** Tells the top bar which city this page belongs to. A city the visitor already chose is kept. */
export default function PageCity({ city }: { city: string }) {
  useEffect(() => {
    setPageCity(city)
    return () => setPageCity(null)
  }, [city])
  return null
}
