import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE, TENANT_COOKIE } from '@/lib/admin-session'

export async function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL('/admin/login', request.url))
  response.cookies.set(SESSION_COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 })
  response.cookies.set(TENANT_COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 })
  return response
}

export async function POST(request: NextRequest) {
  return GET(request)
}
