import { permanentRedirect } from 'next/navigation'

export const runtime = 'nodejs'

// Retired expansion campaign: use the current four-city restaurant directory.
export default function RetiredCampaignPage() {
  permanentRedirect('/directory?category=Restaurants')
}
