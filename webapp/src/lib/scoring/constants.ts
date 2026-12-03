/** Signal weights — must sum to 1.0 */
export const WEIGHTS = {
  videoCount30d: 0.40,
  collabCount: 0.30,
  engagementRate: 0.20,
  responseSpeed: 0.10,
} as const

/** Score thresholds for tier classification */
export const THRESHOLDS = {
  GREEN: 70,
  YELLOW: 40,
} as const

/**
 * Normalization ceilings (raw value that maps to score 100).
 * These are calibrated for US TikTok Shop creators.
 * Revisit after collecting real user data.
 */
export const NORMALIZERS = {
  /** 20+ videos/month = fully active creator */
  videoCountMax: 20,
  /** 10+ affiliate brands = proven commerce creator */
  collabCountMax: 10,
  /** 5% engagement rate = highly engaged audience */
  engagementRateMax: 0.05,
} as const

/** Default response speed when user hasn't entered it yet */
export const DEFAULT_RESPONSE_SPEED = 50
