export interface Creator {
  id: string
  username: string
  nickname: string
  avatarUrl?: string
  region: string
  category: string
  followerCount: number
  likesCount: number
  videoCount: number
  /** Videos posted in the last 30 days — primary signal for posting cadence */
  video30dCount: number
  /** Number of distinct brands/products promoted historically */
  collabCount: number
  /** Decimal ratio: likesCount / followerCount (e.g. 0.05 = 5%) */
  engagementRate: number
}

export interface CreatorSearchParams {
  category?: string
  region?: string
  page?: number
  pagesize?: number
}
