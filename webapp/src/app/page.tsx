import { searchCreators, isMockMode } from '@/lib/fastmoss'
import { calculateSampleScore } from '@/lib/scoring/engine'
import { MOCK_CATEGORIES } from '@/lib/fastmoss/mock'
import MockBanner from '@/components/MockBanner'
import CreatorCard from '@/components/CreatorCard'
import CategoryFilter from './CategoryFilter'
import type { CreatorWithScore } from '@/types/score'

interface PageProps {
  searchParams: Promise<{ category?: string; region?: string }>
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams
  const category = params.category ?? 'All'
  const region = params.region ?? 'US'

  const { items, isMock } = await searchCreators({
    category: category === 'All' ? undefined : category,
    region,
    pagesize: 20,
  })

  const scored: CreatorWithScore[] = items.map((creator) => ({
    creator,
    score: calculateSampleScore(creator),
  }))

  // Sort: green first, then yellow, then red; within tier by score desc
  const tierOrder = { green: 0, yellow: 1, red: 2 }
  scored.sort((a, b) => {
    const tierDiff = tierOrder[a.score.tier] - tierOrder[b.score.tier]
    return tierDiff !== 0 ? tierDiff : b.score.score - a.score.score
  })

  const greenCount = scored.filter((s) => s.score.tier === 'green').length
  const yellowCount = scored.filter((s) => s.score.tier === 'yellow').length
  const redCount = scored.filter((s) => s.score.tier === 'red').length

  return (
    <>
      {isMock && <MockBanner />}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight">Creator Scoring</h1>
          <p className="text-zinc-400 text-sm mt-1">
            Find TikTok Shop creators worth sending samples to — scored before you ship.
          </p>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Send Sample', count: greenCount, color: 'text-green-400 bg-green-500/10 ring-green-500/20' },
            { label: 'Borderline', count: yellowCount, color: 'text-yellow-400 bg-yellow-500/10 ring-yellow-500/20' },
            { label: 'Skip', count: redCount, color: 'text-red-400 bg-red-500/10 ring-red-500/20' },
          ].map(({ label, count, color }) => (
            <div key={label} className={`rounded-xl ring-1 p-4 text-center ${color}`}>
              <div className="text-3xl font-black">{count}</div>
              <div className="text-xs font-semibold mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Filter */}
        <CategoryFilter
          categories={['All', ...MOCK_CATEGORIES]}
          current={category}
        />

        {/* Creator grid */}
        {scored.length === 0 ? (
          <p className="text-zinc-500 text-sm mt-8 text-center py-16">
            No creators found for this filter.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
            {scored.map((data) => (
              <CreatorCard key={data.creator.id} data={data} isMock={isMock} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
