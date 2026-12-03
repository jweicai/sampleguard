import { NextRequest, NextResponse } from 'next/server'
import { searchCreators, isMockMode } from '@/lib/fastmoss'
import { calculateSampleScore } from '@/lib/scoring/engine'

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const category = searchParams.get('category') ?? undefined
  const region = searchParams.get('region') ?? 'US'
  const page = Number(searchParams.get('page') ?? 1)
  const pagesize = Math.min(50, Number(searchParams.get('pagesize') ?? 20))

  try {
    const { items, total, isMock } = await searchCreators({
      category,
      region,
      page,
      pagesize,
    })

    const scored = items.map((creator) => ({
      creator,
      score: calculateSampleScore(creator),
    }))

    return NextResponse.json({ items: scored, total, isMock, page, pagesize })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
