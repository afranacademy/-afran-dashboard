import { NextResponse } from 'next/server'
import { fetchRawResponses, rawResponsesToCsv } from '@/lib/repositories/rawRepo'

export const runtime = 'nodejs'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)

    const from = searchParams.get('from')
    const to = searchParams.get('to')
    const testSlug = searchParams.get('testSlug')
    const level = searchParams.get('level')
    const format = searchParams.get('format')
    const search = searchParams.get('search')

    const page = parseInt(searchParams.get('page') || '1', 10)
    const pageSize = parseInt(searchParams.get('pageSize') || '50', 10)

    const result = await fetchRawResponses({
      from,
      to,
      testSlug,
      level,
      search,
      page: Number.isNaN(page) || page < 1 ? 1 : page,
      pageSize: Number.isNaN(pageSize) || pageSize < 1 ? 50 : pageSize,
    })

    // CSV export
    if (format === 'csv') {
      const csv = rawResponsesToCsv(result.rows)

      return new NextResponse(csv, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="afran-raw-data.csv"',
        },
      })
    }

    // JSON response
    return NextResponse.json(result)
  } catch (err) {
    console.error('[raw-data] Unexpected error:', err)
    return NextResponse.json(
      { error: 'Failed to load raw test responses' },
      { status: 500 }
    )
  }
}
