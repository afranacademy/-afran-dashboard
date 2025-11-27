import { NextResponse } from 'next/server'
import { fetchUsersList } from '@/lib/repositories/usersRepo'

export const runtime = 'nodejs'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)

    const from = searchParams.get('from')
    const to = searchParams.get('to')
    const search = searchParams.get('search')

    const users = await fetchUsersList(from, to, search)

    return NextResponse.json({ users })
  } catch (err) {
    console.error('[users-list] Unexpected error:', err)
    return NextResponse.json(
      { error: 'Failed to load users list' },
      { status: 500 }
    )
  }
}
