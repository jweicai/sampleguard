import type { Creator } from '@/types/creator'

/**
 * Mock TikTok Shop creator data — used when FASTMOSS_API_KEY is not set.
 * Covers all three score tiers (green/yellow/red) for UI testing.
 * Scores shown are approximate based on the 4-signal engine.
 */
export const MOCK_CREATORS: Creator[] = [
  // ── GREEN tier (score 70+) ──────────────────────────────────────────────
  {
    id: 'c001', username: 'makeupwithsara', nickname: 'Sara Glam',
    region: 'US', category: 'Beauty',
    followerCount: 185_000, likesCount: 9_250_000,
    videoCount: 420, video30dCount: 18, collabCount: 12,
    engagementRate: 0.05,
  },
  {
    id: 'c002', username: 'techunboxjake', nickname: 'Jake Unboxes',
    region: 'US', category: 'Tech',
    followerCount: 320_000, likesCount: 14_400_000,
    videoCount: 680, video30dCount: 22, collabCount: 15,
    engagementRate: 0.045,
  },
  {
    id: 'c003', username: 'fitnesscoachamy', nickname: 'Amy Fits',
    region: 'US', category: 'Fitness',
    followerCount: 92_000, likesCount: 5_520_000,
    videoCount: 310, video30dCount: 15, collabCount: 8,
    engagementRate: 0.06,
  },
  {
    id: 'c004', username: 'cookingwithmike', nickname: 'Chef Mike Daily',
    region: 'US', category: 'Food',
    followerCount: 445_000, likesCount: 16_910_000,
    videoCount: 850, video30dCount: 20, collabCount: 20,
    engagementRate: 0.038,
  },
  {
    id: 'c005', username: 'skincarequeenrose', nickname: 'Rose Skincare',
    region: 'US', category: 'Beauty',
    followerCount: 67_000, likesCount: 3_216_000,
    videoCount: 230, video30dCount: 11, collabCount: 6,
    engagementRate: 0.048,
  },
  // ── YELLOW tier (score 40–69) ───────────────────────────────────────────
  {
    id: 'c006', username: 'homedecorlex', nickname: 'Lex Home Vibes',
    region: 'US', category: 'Home',
    followerCount: 78_000, likesCount: 2_418_000,
    videoCount: 190, video30dCount: 8, collabCount: 4,
    engagementRate: 0.031,
  },
  {
    id: 'c007', username: 'gymlifebro', nickname: 'Gym Life Bro',
    region: 'US', category: 'Fitness',
    followerCount: 55_000, likesCount: 1_540_000,
    videoCount: 170, video30dCount: 12, collabCount: 2,
    engagementRate: 0.028,
  },
  {
    id: 'c008', username: 'beautywithkay', nickname: 'Kay Beauty',
    region: 'US', category: 'Beauty',
    followerCount: 150_000, likesCount: 6_000_000,
    videoCount: 290, video30dCount: 5, collabCount: 7,
    engagementRate: 0.04,
  },
  {
    id: 'c009', username: 'gadgetreviewtom', nickname: 'Tom Reviews Tech',
    region: 'US', category: 'Tech',
    followerCount: 68_000, likesCount: 1_496_000,
    videoCount: 220, video30dCount: 10, collabCount: 5,
    engagementRate: 0.022,
  },
  {
    id: 'c010', username: 'kidsactivitiesdaily', nickname: 'Kids & Play',
    region: 'US', category: 'Kids',
    followerCount: 85_000, likesCount: 3_145_000,
    videoCount: 240, video30dCount: 9, collabCount: 5,
    engagementRate: 0.037,
  },
  {
    id: 'c011', username: 'petmomlife', nickname: 'Pet Mom Diaries',
    region: 'US', category: 'Pets',
    followerCount: 38_000, likesCount: 1_330_000,
    videoCount: 155, video30dCount: 7, collabCount: 3,
    engagementRate: 0.035,
  },
  {
    id: 'c012', username: 'cookingsimple', nickname: 'Simple Kitchen',
    region: 'US', category: 'Food',
    followerCount: 195_000, likesCount: 5_655_000,
    videoCount: 310, video30dCount: 4, collabCount: 8,
    engagementRate: 0.029,
  },
  // ── RED tier (score <40) ────────────────────────────────────────────────
  {
    id: 'c013', username: 'randommemes99', nickname: 'Meme Central',
    region: 'US', category: 'Entertainment',
    followerCount: 2_100_000, likesCount: 16_800_000,
    videoCount: 1_200, video30dCount: 2, collabCount: 0,
    engagementRate: 0.008,
  },
  {
    id: 'c014', username: 'lifestylevlogger', nickname: 'Daily Lifestyle',
    region: 'US', category: 'Lifestyle',
    followerCount: 45_000, likesCount: 675_000,
    videoCount: 95, video30dCount: 3, collabCount: 1,
    engagementRate: 0.015,
  },
  {
    id: 'c015', username: 'fashioninfluencer', nickname: 'Fashion Icon',
    region: 'US', category: 'Fashion',
    followerCount: 890_000, likesCount: 4_450_000,
    videoCount: 540, video30dCount: 1, collabCount: 1,
    engagementRate: 0.005,
  },
  {
    id: 'c016', username: 'beautyreviews', nickname: 'Beauty Reviews Daily',
    region: 'US', category: 'Beauty',
    followerCount: 32_000, likesCount: 672_000,
    videoCount: 110, video30dCount: 4, collabCount: 0,
    engagementRate: 0.021,
  },
  {
    id: 'c017', username: 'techenthusiast', nickname: 'Tech Nerd',
    region: 'US', category: 'Tech',
    followerCount: 120_000, likesCount: 2_160_000,
    videoCount: 280, video30dCount: 2, collabCount: 1,
    engagementRate: 0.018,
  },
  {
    id: 'c018', username: 'dancewithJess', nickname: 'Jess Dances',
    region: 'US', category: 'Dance',
    followerCount: 1_200_000, likesCount: 3_600_000,
    videoCount: 920, video30dCount: 25, collabCount: 0,
    engagementRate: 0.003,
  },
  {
    id: 'c019', username: 'travelwithemma', nickname: 'Emma Travels',
    region: 'US', category: 'Travel',
    followerCount: 290_000, likesCount: 7_250_000,
    videoCount: 380, video30dCount: 3, collabCount: 2,
    engagementRate: 0.025,
  },
  {
    id: 'c020', username: 'fashiondailylyn', nickname: 'Lyn Fashion',
    region: 'US', category: 'Fashion',
    followerCount: 230_000, likesCount: 11_960_000,
    videoCount: 490, video30dCount: 16, collabCount: 11,
    engagementRate: 0.052,
  },
]

export const MOCK_CATEGORIES = [
  'Beauty', 'Tech', 'Fitness', 'Food', 'Fashion',
  'Home', 'Pets', 'Kids', 'Lifestyle', 'Travel',
  'Entertainment', 'Dance',
]

export function filterMockCreators(params: {
  category?: string
  region?: string
  page?: number
  pagesize?: number
}): { items: Creator[]; total: number } {
  let results = [...MOCK_CREATORS]

  if (params.category && params.category !== 'All') {
    results = results.filter(
      (c) => c.category.toLowerCase() === params.category!.toLowerCase()
    )
  }
  if (params.region) {
    results = results.filter(
      (c) => c.region.toLowerCase() === params.region!.toLowerCase()
    )
  }

  const pagesize = params.pagesize ?? 20
  const page = params.page ?? 1
  const start = (page - 1) * pagesize
  const items = results.slice(start, start + pagesize)

  return { items, total: results.length }
}
