'use client'

import { useState } from 'react'
import type { CreatorWithScore } from '@/types/score'
import ScoreBadge from './ScoreBadge'
import ScoreBreakdown from './ScoreBreakdown'

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return String(n)
}

interface Props {
  data: CreatorWithScore
  isMock?: boolean
}

export default function CreatorCard({ data, isMock = false }: Props) {
  const { creator, score } = data
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="bg-zinc-900 border border-white/10 rounded-xl overflow-hidden
      hover:border-white/20 transition-colors">
      <div
        className="p-4 cursor-pointer"
        onClick={() => setExpanded((v) => !v)}
      >
        <div className="flex items-start gap-4">
          {/* Avatar placeholder */}
          <div className="w-11 h-11 rounded-full bg-zinc-800 flex items-center justify-center
            text-lg font-bold text-zinc-500 shrink-0">
            {creator.nickname.charAt(0)}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm truncate">{creator.nickname}</span>
              {isMock && (
                <span className="text-xs text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded
                  font-mono shrink-0">
                  MOCK
                </span>
              )}
            </div>
            <div className="text-xs text-zinc-500 mt-0.5">@{creator.username}</div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-zinc-400">
              <span>{formatCount(creator.followerCount)} followers</span>
              <span>{creator.video30dCount} videos/30d</span>
              <span>{(creator.engagementRate * 100).toFixed(1)}% eng.</span>
              <span className="text-zinc-600">{creator.category}</span>
            </div>
          </div>

          <ScoreBadge
            score={score.score}
            tier={score.tier}
            label={score.label}
            size="sm"
          />
        </div>
      </div>

      {expanded && (
        <div className="border-t border-white/10 p-4">
          <ScoreBreakdown score={score} />
        </div>
      )}
    </div>
  )
}
