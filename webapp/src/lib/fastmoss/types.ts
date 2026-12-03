/**
 * FastMoss API types — based on documented endpoints at openapi.fastmoss.com.
 * Field names are inferred from the API description; verify against actual
 * responses once a real API key is available.
 */

export interface FastMossSearchRequest {
  filter?: {
    region?: string
    category_id?: string
    date_info?: {
      start_date?: string
      end_date?: string
    }
    min_followers?: number
    max_followers?: number
  }
  orderby?: string
  page?: number
  pagesize?: number
}

/** Raw creator shape returned by FastMoss creator search endpoints */
export interface FastMossCreator {
  creator_id: string
  username: string
  nickname: string
  region: string
  category: string
  follower_count: number
  like_count: number
  video_count: number
  /** Videos in the last 30 days — may not exist in all endpoints */
  video_30d_count?: number
  /** Affiliate brand/product count — may not exist in all endpoints */
  collab_brand_count?: number
  avatar_url?: string
}

export interface FastMossSearchResponse {
  code: number
  message: string
  data: {
    items: FastMossCreator[]
    total: number
    page: number
    pagesize: number
  }
}
