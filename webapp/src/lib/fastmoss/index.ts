/**
 * Unified FastMoss adapter — switches between real API and mock data.
 * When FASTMOSS_API_KEY is not set, all calls use the local mock dataset
 * and every response includes `isMock: true`.
 *
 * Usage:
 *   import { searchCreators, isMockMode } from '@/lib/fastmoss'
 */
import type { Creator, CreatorSearchParams } from '@/types/creator'
import { filterMockCreators } from './mock'
import { searchCreators as searchReal } from './client'

export const isMockMode = !process.env.FASTMOSS_API_KEY

export async function searchCreators(
  params: CreatorSearchParams
): Promise<{ items: Creator[]; total: number; isMock: boolean }> {
  if (isMockMode) {
    const result = filterMockCreators(params)
    return { ...result, isMock: true }
  }

  const result = await searchReal(params)
  return { ...result, isMock: false }
}
