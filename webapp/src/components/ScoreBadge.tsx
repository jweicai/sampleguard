import type { ScoreTier } from '@/types/score'

interface Props {
  score: number
  tier: ScoreTier
  label: string
  size?: 'sm' | 'md' | 'lg'
}

const tierStyles: Record<ScoreTier, { ring: string; bg: string; text: string; dot: string }> = {
  green:  { ring: 'ring-green-500/40', bg: 'bg-green-500/10',  text: 'text-green-400',  dot: 'bg-green-500'  },
  yellow: { ring: 'ring-yellow-500/40', bg: 'bg-yellow-500/10', text: 'text-yellow-400', dot: 'bg-yellow-500' },
  red:    { ring: 'ring-red-500/40',   bg: 'bg-red-500/10',    text: 'text-red-400',    dot: 'bg-red-500'    },
}

export default function ScoreBadge({ score, tier, label, size = 'md' }: Props) {
  const s = tierStyles[tier]
  const scoreSize = size === 'lg' ? 'text-5xl' : size === 'sm' ? 'text-2xl' : 'text-3xl'
  const labelSize = size === 'lg' ? 'text-sm' : 'text-xs'

  return (
    <div
      className={`inline-flex flex-col items-center justify-center rounded-xl ring-1
        ${s.ring} ${s.bg} ${size === 'lg' ? 'w-28 h-28' : size === 'sm' ? 'w-16 h-16' : 'w-20 h-20'}`}
    >
      <span className={`font-black tabular-nums ${scoreSize} ${s.text}`}>{score}</span>
      <span className={`${labelSize} font-semibold ${s.text} leading-tight text-center px-1`}>
        {label}
      </span>
    </div>
  )
}
