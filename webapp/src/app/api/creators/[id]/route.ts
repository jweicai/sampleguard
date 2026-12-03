import { NextRequest, NextResponse } from 'next/server'
import { searchCreators } from '@/lib/fastmoss'
import { calculateSampleScore } from '@/lib/scoring/engine'

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const responseSpeed = req.nextUrl.searchParams.get('responseSpeed')

  try {
    // Look up the creator by id from the full mock/real dataset
    const { items } = await searchCreators({ pagesize: 50 })
    const creator = items.find((c) => c.id === id)

    if (!creator) {
      return NextResponse.json({ error: 'Creator not found' }, { status: 404 })
    }

    const score = calculateSampleScore(
      creator,
      responseSpeed !== null ? Number(responseSpeed) : undefined
    )

    return NextResponse.json({ creator, score })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
