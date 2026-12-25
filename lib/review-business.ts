import { getSupabaseClient } from './supabase'

export type BusinessDecision = 'approve' | 'reject' | 'unpublish'

export async function reviewBusiness(id: string, action: BusinessDecision, note: string, evidence: string) {
  const { data, error } = await getSupabaseClient().rpc('review_existing_business', {
    p_id: id, p_action: action, p_note: note.trim(),
    p_evidence_url: action === 'approve' ? evidence.trim() : null,
  })
  if (error || data !== id) throw new Error(error?.message || 'No saved moderation decision was returned.')
}
