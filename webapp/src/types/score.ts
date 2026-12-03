export type ScoreTier = 'green' | 'yellow' | 'red'

export interface SignalScore {
  raw: number
  /** Normalized to 0-100 scale */
  normalized: number
  weight: number
  label: string
  description: string
}

export interface SampleScore {
  /** Final weighted score, 0-100 */
  score: number
  tier: ScoreTier
  /** Human-readable decision: "Send Sample" | "Borderline" | "Skip" */
  label: string
  signals: {
    videoCount30d: SignalScore
    collabCount: SignalScore
    engagementRate: SignalScore
    responseSpeed: SignalScore
  }
  /** True when responseSpeed is unknown (defaulted to 50) */
  isEstimated: boolean
}

export interface CreatorWithScore {
  creator: import('./creator').Creator
  score: SampleScore
}
