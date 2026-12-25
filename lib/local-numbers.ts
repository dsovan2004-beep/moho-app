import type { SupabaseClient } from '@supabase/supabase-js'
import { RELAUNCH_CITY_NAMES } from './cities'
import { openShare } from './open-days'

export type NumbersRow = { city: string; category: string; hours?: string | null }

// Too few listings make a percentage misleading, so smaller groups show no share.
export const MIN_SHARE = 10

export function hoursSummary(rows: NumbersRow[]) {
  const [saturday, sunday, late] = (['Saturday', 'Sunday', 'late'] as const).map(when => openShare(rows, when))
  const share = (open: number) => saturday.known >= MIN_SHARE ? Math.round(open / saturday.known * 100) : null
  return { listings: rows.length, withHours: saturday.known, saturday: share(saturday.open), sunday: share(sunday.open), late: share(late.open) }
}

export function localNumbers(rows: NumbersRow[]) {
  const by = (names: readonly string[], key: 'city' | 'category') => names.map(name => ({ name, ...hoursSummary(rows.filter(row => row[key] === name)) }))
  const categories = [...new Set(rows.map(row => row.category))].sort()
  return {
    total: hoursSummary(rows),
    cities: by(RELAUNCH_CITY_NAMES, 'city'),
    categories: by(categories, 'category').filter(row => row.saturday !== null).sort((a, b) => b.sunday! - a.sunday! || a.name.localeCompare(b.name)),
  }
}

export async function loadNumbersRows(db: SupabaseClient): Promise<NumbersRow[]> {
  const rows: NumbersRow[] = []
  const pageSize = 500
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await db.from('businesses').select('city,category,hours').eq('status', 'approved').eq('verified', true)
      .in('city', [...RELAUNCH_CITY_NAMES]).order('id').range(from, from + pageSize - 1)
    if (error) throw error
    rows.push(...(data ?? []))
    if ((data ?? []).length < pageSize) break
  }
  return rows
}
