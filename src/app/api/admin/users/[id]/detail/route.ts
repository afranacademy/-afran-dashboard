import { NextResponse } from 'next/server'
import { fetchUserDetail } from '@/lib/repositories/usersRepo'

type RouteContext = {
  params: { id: string }
}

export async function GET(_req: Request, { params }: RouteContext) {
  try {
    const pathname = new URL(_req.url).pathname
    const parts = pathname.split('/').filter(Boolean)
    const usersIndex = parts.findIndex((p) => p === 'users')
    const fallbackId = usersIndex !== -1 ? parts[usersIndex + 1] : undefined
    const userId = params?.id || fallbackId

    if (!userId) {
      console.error('[user-detail API] Missing userId in params', params)
      throw new Error('User ID is required')
    }

    const data = await fetchUserDetail(userId)
    return NextResponse.json(data)
  } catch (error: any) {
    console.error('[user-detail API] error →', error)
    return NextResponse.json(
      {
        error: 'Failed to load user detail',
        details: error?.message ?? 'Unknown error',
      },
      { status: 500 }
    )
  }
}
