import type { Creator } from '@/types/creator'
import type { SampleScore, ScoreTier } from '@/types/score'
import {
  WEIGHTS,
  THRESHOLDS,
  NORMALIZERS,
  DEFAULT_RESPONSE_SPEED,
} from './constants'

function normalize(value: number, max: number): number {
  return Math.min(100, Math.round((value / max) * 100))
}

function getTier(score: number): ScoreTier {
  if (score >= THRESHOLDS.GREEN) return 'green'
  if (score >= THRESHOLDS.YELLOW) return 'yellow'
  return 'red'
}

const TIER_LABELS: Record<ScoreTier, string> = {
  green: 'Send Sample',
  yellow: 'Borderline',
  red: 'Skip',
}

export function calculateSampleScore(
  creator: Creator,
  responseSpeedScore?: number
): SampleScore {
  const responseSpeed = responseSpeedScore ?? DEFAULT_RESPONSE_SPEED
  const isEstimated = responseSpeedScore === undefined

  const videoNorm = normalize(creator.video30dCount, NORMALIZERS.videoCountMax)
  const collabNorm = normalize(creator.collabCount, NORMALIZERS.collabCountMax)
  const engagementNorm = normalize(creator.engagementRate, NORMALIZERS.engagementRateMax)
  const responseNorm = Math.min(100, Math.max(0, Math.round(responseSpeed)))

  const score = Math.round(
    videoNorm * WEIGHTS.videoCount30d +
    collabNorm * WEIGHTS.collabCount +
    engagementNorm * WEIGHTS.engagementRate +
    responseNorm * WEIGHTS.responseSpeed
  )

  const tier = getTier(score)

  return {
    score,
    tier,
    label: TIER_LABELS[tier],
    isEstimated,
    signals: {
      videoCount30d: {
        raw: creator.video30dCount,
        normalized: videoNorm,
        weight: WEIGHTS.videoCount30d,
        label: '30-Day Videos',
        description: `${creator.video30dCount} videos in the last 30 days`,
      },
      collabCount: {
        raw: creator.collabCount,
        normalized: collabNorm,
        weight: WEIGHTS.collabCount,
        label: 'Brand Collabs',
        description: `${creator.collabCount} brands/products promoted historically`,
      },
      engagementRate: {
        raw: creator.engagementRate,
        normalized: engagementNorm,
        weight: WEIGHTS.engagementRate,
        label: 'Engagement Rate',
        description: `${(creator.engagementRate * 100).toFixed(2)}% (likes ÷ followers)`,
      },
      responseSpeed: {
        raw: responseSpeed,
        normalized: responseNorm,
        weight: WEIGHTS.responseSpeed,
        label: 'Response Speed',
        description: isEstimated
          ? 'Unknown — using default 50. Update after first contact.'
          : `Self-reported: ${responseSpeed}/100`,
      },
    },
  }
}
