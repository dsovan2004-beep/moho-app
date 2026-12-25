import type { SupabaseClient } from '@supabase/supabase-js'
import { RELAUNCH_CITY_NAMES } from './cities'
import { ITEM_PREFIX } from './lost-items'

export type Board = 'posts' | 'pets' | 'items'

/** Whether a public board has nothing to show. Null when it could not be read, which must not remove a page from Google. */
export async function boardIsEmpty(db: SupabaseClient, board: Board, city?: string): Promise<boolean | null> {
  const cities = city ? [city] : [...RELAUNCH_CITY_NAMES]
  const { data, error } = board === 'posts'
    ? await db.from('community_posts').select('id').neq('status', 'flagged').neq('status', 'removed').in('city', cities).limit(1)
    : board === 'items'
      ? await db.from('lost_and_found').select('id').in('city', cities).like('title', `${ITEM_PREFIX}%`).limit(1)
      : await db.from('lost_and_found').select('id').in('city', cities).not('title', 'like', `${ITEM_PREFIX}%`).limit(1)
  return error ? null : (data ?? []).length === 0
}
