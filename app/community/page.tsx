export const runtime = 'nodejs'

import { shareImage } from '@/lib/share-image'
import { CHIP_ROW, CHOSEN_CHIP } from '@/lib/chip-row'
import { getSupabaseClient, type CommunityPost } from '@/lib/supabase'
import Link from 'next/link'
import { RELAUNCH_CITY_NAMES } from '@/lib/cities'
import { boardIsEmpty } from '@/lib/empty-boards'
import CommunityNewPost from '@/app/components/CommunityNewPost'

// ── SEO Metadata ──────────────────────────────────────────────────────────────

interface MetaProps {
  searchParams: Promise<{ city?: string; category?: string }>
}

export async function generateMetadata({ searchParams }: MetaProps) {
  const params = await searchParams
  const city = params.city && params.city !== 'All Cities' ? params.city : null

  const title = city
    ? `${city} Community Board — Neighbors & Local Posts | MoHoLocal`
    : 'Community Board — Local Conversations in the 209 | MoHoLocal'

  const description = city
    ? `Join the ${city} community on MoHoLocal. Ask questions, share recommendations, post for sale items, and connect with your neighbors.`
    : 'Local conversations from Mountain House, Tracy, Lathrop and Manteca. Recommendations, questions, jobs, for sale, and more from your neighbors.'

  const cityPath = RELAUNCH_CITY_NAMES.some(name => name === city) ? `?${new URLSearchParams({ city: city! })}` : ''
  return {
    title,
    description,
    // Topic filters are views of one city's board.
    alternates: { canonical: `https://www.moholocal.com/community${cityPath}` },
    ...(await boardIsEmpty(getSupabaseClient(), 'posts', cityPath ? city! : undefined) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url: `https://www.moholocal.com/community${city ? `?city=${encodeURIComponent(city)}` : ''}`,
      siteName: 'MoHoLocal',
      images: [shareImage(city)],
    },
  }
}

// ── Constants ─────────────────────────────────────────────────────────────────

const CITIES = ['All Cities', 'Mountain House', 'Tracy', 'Lathrop', 'Manteca']

const CATEGORIES = [
  'All', 'General', 'Recommendations', 'For Sale', 'Free Items',
  'Jobs', 'Services', 'Safety', 'Neighbors', 'Question',
]

const CATEGORY_COLORS: Record<string, string> = {
  General: 'bg-gray-100 text-gray-700',
  Recommendations: 'bg-blue-100 text-blue-700',
  'For Sale': 'bg-green-100 text-green-700',
  'Free Items': 'bg-teal-100 text-teal-700',
  Jobs: 'bg-purple-100 text-purple-700',
  Services: 'bg-indigo-100 text-indigo-700',
  Safety: 'bg-red-100 text-red-700',
  Neighbors: 'bg-amber-100 text-amber-700',
  Question: 'bg-orange-100 text-orange-700',
}

const CITY_COLORS: Record<string, string> = {
  'Mountain House': 'bg-blue-50 text-blue-700',
  Tracy: 'bg-green-50 text-green-700',
  Lathrop: 'bg-purple-50 text-purple-700',
  Manteca: 'bg-orange-50 text-orange-700',
  Brentwood: 'bg-teal-50 text-teal-700',
}

interface PageProps {
  searchParams: Promise<{ city?: string; category?: string }>
}

async function getPosts(city?: string, category?: string): Promise<CommunityPost[]> {
  const supabase = getSupabaseClient()
  let req = supabase
    .from('community_posts')
    .select('*')
    // Exclude flagged/removed posts so only community-safe content is public
    .neq('status', 'flagged')
    .neq('status', 'removed')
    .order('created_at', { ascending: false })
    .limit(50)  // performance guard — paginate if board grows beyond 50 visible posts

  if (city && city !== 'All Cities') {
    req = req.eq('city', city)
  }
  if (category && category !== 'All') {
    req = req.eq('category', category)
  }

  const { data, error } = await req
  if (error) console.error(error)
  return (data ?? []) as CommunityPost[]
}

/** Batch-fetch total reaction counts for a list of post IDs.
 *  Returns a map of postId → total reaction count. */
async function getReactionCounts(postIds: string[]): Promise<Record<string, number>> {
  if (postIds.length === 0) return {}
  const supabase = getSupabaseClient()
  const { data } = await supabase
    .from('post_reactions')
    .select('post_id')
    .in('post_id', postIds)

  const counts: Record<string, number> = {}
  for (const row of data ?? []) {
    counts[row.post_id] = (counts[row.post_id] ?? 0) + 1
  }
  return counts
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const minutes = Math.floor(diff / 60000)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

function PostCard({ post, reactionCount = 0 }: { post: CommunityPost; reactionCount?: number }) {
  const catColor = CATEGORY_COLORS[post.category] ?? 'bg-gray-100 text-gray-700'
  const cityColor = CITY_COLORS[post.city] ?? 'bg-gray-50 text-gray-600'

  return (
    <Link href={`/community/${post.id}`} className="block">
    <article className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-700 flex items-center justify-center text-white font-bold text-sm">
          {post.author_name?.charAt(0)?.toUpperCase() ?? '?'}
        </div>

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-semibold text-gray-800 text-sm">{post.author_name}</span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cityColor}`}>
              {post.city}
            </span>
            <span className="text-gray-400 text-xs">{timeAgo(post.created_at)}</span>
          </div>

          {/* Category badge */}
          <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-2 ${catColor}`}>
            {post.category}
          </span>

          {/* Title + Content */}
          <h3 className="font-bold text-gray-900 mb-1">{post.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-3">{post.content}</p>

          {/* Photo */}
          {(post as any).image_url && (
            <div className="mt-3 rounded-xl overflow-hidden border border-gray-100">
              <img
                src={(post as any).image_url}
                alt={post.title}
                className="w-full max-h-64 object-cover"
              />
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              💬 <span>
                {(post.reply_count ?? 0) === 0
                  ? 'Be the first to reply'
                  : `${post.reply_count} ${post.reply_count === 1 ? 'reply' : 'replies'}`}
              </span>
            </span>
            {reactionCount > 0 && (
              <span className="flex items-center gap-1">
                ✨ <span>{reactionCount} {reactionCount === 1 ? 'reaction' : 'reactions'}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
    </Link>
  )
}

export default async function CommunityPage({ searchParams }: PageProps) {
  const params = await searchParams
  const city = params.city ?? 'All Cities'
  const category = params.category ?? 'All'

  let posts: CommunityPost[] = []
  let failed = false
  let reactionCounts: Record<string, number> = {}
  try {
    posts = await getPosts(city, category)
    reactionCounts = await getReactionCounts(posts.map((p) => p.id))
  } catch (err) {
    console.error('CommunityPage fetch failed:', err)
    failed = true
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
      <div className="mb-4 sm:mb-6 flex items-start justify-between gap-2 sm:gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Community Board</h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            {city !== 'All Cities'
              ? `${posts.length} post${posts.length !== 1 ? 's' : ''} in ${city}`
              : `${posts.length} post${posts.length !== 1 ? 's' : ''} across the 209`}
          </p>
        </div>
        <CommunityNewPost currentCity={city} />
      </div>

      {/* Most questions here are "anyone know a good…", which the directory can often answer right away. */}
      <form action="/directory" className="mb-4 sm:mb-6 rounded-2xl border border-[#dce5d5] bg-[#f0f4ec] p-3 sm:p-5">
        <input type="hidden" name="city" value={CITIES.includes(city) ? city : 'All Cities'} />
        <label htmlFor="community-ask" className="block font-bold text-[#19352d]">Need a recommendation?</label>
        <p className="mt-1 text-sm text-slate-600">Ask it the way you’d ask a neighbor. We’ll show local listings right away, no sign-in needed.</p>
        <div className="mt-2 sm:mt-3 flex gap-2">
          <input id="community-ask" name="q" type="search" required maxLength={100} placeholder="Anyone know a good handyman in Tracy?" className="min-h-11 w-full min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-[#19352d]" />
          <button className="min-h-11 rounded-xl bg-[#19352d] px-5 py-2.5 text-sm font-bold text-white focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#19352d]">Find<span className="sr-only sm:not-sr-only"> local help</span></button>
        </div>
      </form>

      {/* City Filter */}
      <div className={`${CHIP_ROW} mb-2 sm:mb-3`}>
        {CITIES.map((c) => (
          <Link
            key={c}
            href={`/community?city=${encodeURIComponent(c)}&category=${encodeURIComponent(category)}`}
            className={`inline-flex min-h-11 items-center text-sm font-semibold px-4 rounded-full transition-all ${
              city === c
                ? CHOSEN_CHIP + ' bg-[#1e3a5f] text-white shadow-sm'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-700'
            }`}
          >
            {c}
          </Link>
        ))}
      </div>

      {/* Category Filter */}
      <div className={`${CHIP_ROW} mb-4 sm:mb-6 sm:pb-6 border-b border-gray-100`}>
        {CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={`/community?city=${encodeURIComponent(city)}&category=${encodeURIComponent(cat)}`}
            className={`inline-flex min-h-11 items-center text-xs font-semibold px-3 rounded-full transition-all ${
              category === cat
                ? CHOSEN_CHIP + ' bg-gray-800 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat}
          </Link>
        ))}
      </div>

      {/* Posts */}
      {posts.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-3">💬</p>
          <p className="font-medium">{failed ? 'Posts couldn’t load' : 'No posts yet'}</p>
          <p className="text-sm mt-1">{failed ? 'Please refresh the page to try again.' : 'Be the first to post in this community!'}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} reactionCount={reactionCounts[post.id] ?? 0} />
          ))}
        </div>
      )}
    </div>
  )
}
