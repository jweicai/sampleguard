'use client'

import type { SampleScore } from '@/types/score'

interface Props {
  score: SampleScore
}

function SignalBar({ label, description, normalized, weight, raw }: {
  label: string
  description: string
  normalized: number
  weight: number
  raw: number
  rawUnit?: string
}) {
  const contribution = Math.round(normalized * weight)
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <div>
          <span className="font-medium text-white">{label}</span>
          <span className="text-zinc-500 ml-2">×{(weight * 100).toFixed(0)}%</span>
        </div>
        <div className="tabular-nums text-zinc-400">
          <span className="text-white font-semibold">{normalized}</span>
          <span className="text-zinc-600">/100</span>
          <span className="text-zinc-600 ml-2">→ +{contribution} pts</span>
        </div>
      </div>
      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-[#00c853] transition-all"
          style={{ width: `${normalized}%` }}
        />
      </div>
      <p className="text-xs text-zinc-500">{description}</p>
    </div>
  )
}

export default function ScoreBreakdown({ score }: Props) {
  const { signals, isEstimated } = score

  return (
    <div className="bg-zinc-900 border border-white/10 rounded-xl p-5 space-y-5">
      <div className="text-xs text-zinc-500 font-mono">
        Score = Σ (normalized_signal × weight)
      </div>

      <div className="space-y-4">
        <SignalBar
          label={signals.videoCount30d.label}
          description={signals.videoCount30d.description}
          normalized={signals.videoCount30d.normalized}
          weight={signals.videoCount30d.weight}
          raw={signals.videoCount30d.raw}
        />
        <SignalBar
          label={signals.collabCount.label}
          description={signals.collabCount.description}
          normalized={signals.collabCount.normalized}
          weight={signals.collabCount.weight}
          raw={signals.collabCount.raw}
        />
        <SignalBar
          label={signals.engagementRate.label}
          description={signals.engagementRate.description}
          normalized={signals.engagementRate.normalized}
          weight={signals.engagementRate.weight}
          raw={signals.engagementRate.raw}
        />
        <SignalBar
          label={signals.responseSpeed.label}
          description={signals.responseSpeed.description}
          normalized={signals.responseSpeed.normalized}
          weight={signals.responseSpeed.weight}
          raw={signals.responseSpeed.raw}
        />
      </div>

      {isEstimated && (
        <p className="text-xs text-zinc-600 border-t border-white/5 pt-3">
          Response speed is unknown — using default 50. Update it after first contact to sharpen the score.
        </p>
      )}
    </div>
  )
}
