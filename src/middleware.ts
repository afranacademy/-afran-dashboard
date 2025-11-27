import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const ADMIN_USER = process.env.DASHBOARD_USER
const ADMIN_PASS = process.env.DASHBOARD_PASS

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname

  // Protect only dashboard routes
  if (!path.startsWith('/dashboard')) {
    return NextResponse.next()
  }

  const authHeader = req.headers.get('authorization')

  if (!authHeader || !authHeader.startsWith('Basic ')) {
    return new NextResponse('Authentication required', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="AFRAN Dashboard"',
      },
    })
  }

  const encoded = authHeader.split(' ')[1]
  const decoded = Buffer.from(encoded, 'base64').toString()
  const [user, pass] = decoded.split(':')

  if (user !== ADMIN_USER || pass !== ADMIN_PASS) {
    return new NextResponse('Invalid credentials', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="AFRAN Dashboard"',
      },
    })
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*'],
}
