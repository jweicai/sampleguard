/**
 * FastMoss API client — real implementation.
 * Requires FASTMOSS_API_KEY env var.
 *
 * API field names are based on documented endpoint descriptions.
 * Verify field names against actual responses when a real key is available.
 */
import type { Creator, CreatorSearchParams } from '@/types/creator'
import type {
  FastMossSearchRequest,
  FastMossSearchResponse,
  FastMossCreator,
} from './types'

const BASE_URL = 'https://openapi.fastmoss.com'

function getAuthHeader(): string {
  const key = process.env.FASTMOSS_API_KEY
  if (!key) throw new Error('FASTMOSS_API_KEY is not set')
  return `Bearer ${key}`
}

function normalizeCreator(raw: FastMossCreator): Creator {
  const followers = raw.follower_count ?? 1
  return {
    id: raw.creator_id,
    username: raw.username,
    nickname: raw.nickname,
    avatarUrl: raw.avatar_url,
    region: raw.region ?? 'US',
    category: raw.category ?? 'Unknown',
    followerCount: raw.follower_count,
    likesCount: raw.like_count,
    videoCount: raw.video_count,
    video30dCount: raw.video_30d_count ?? 0,
    collabCount: raw.collab_brand_count ?? 0,
    engagementRate: raw.like_count / followers,
  }
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: getAuthHeader(),
    },
    body: JSON.stringify(body),
    next: { revalidate: 3600 },
  })

  if (!res.ok) {
    throw new Error(`FastMoss API error: ${res.status} ${res.statusText}`)
  }

  const data: T = await res.json()
  return data
}

export async function searchCreators(
  params: CreatorSearchParams
): Promise<{ items: Creator[]; total: number }> {
  const request: FastMossSearchRequest = {
    filter: {
      region: params.region ?? 'US',
      ...(params.category ? { category_id: params.category } : {}),
    },
    orderby: 'follower_count',
    page: params.page ?? 1,
    pagesize: params.pagesize ?? 20,
  }

  const res = await post<FastMossSearchResponse>('/creator/v1/search', request)

  if (res.code !== 0 && res.code !== 200) {
    throw new Error(`FastMoss search failed: ${res.message}`)
  }

  return {
    items: res.data.items.map(normalizeCreator),
    total: res.data.total,
  }
}
