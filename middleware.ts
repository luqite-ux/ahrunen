import { NextResponse, type NextRequest } from 'next/server'
import { isWebsiteServiceAvailable, isServiceGuardExcludedPath } from '@/lib/service-status'
import { protectPreviewResponse } from '@/lib/site-content/preview-protection'

const SESSION_COOKIE = 'hq_admin_session'
const PREVIEW_COOKIE = '__Host-hq-site-preview'

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl?.pathname ?? new URL(request.url).pathname

  if (pathname === '/admin/login' || pathname === '/admin/logout') {
    return NextResponse.next()
  }

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    if (!request.cookies.get(SESSION_COOKIE)?.value) {
      const target = request.nextUrl.clone()
      target.pathname = '/admin/login'
      target.searchParams.set('reason', 'unauthorized')
      return NextResponse.redirect(target)
    }
    return NextResponse.next()
  }

  if (isServiceGuardExcludedPath(pathname)) {
    return NextResponse.next()
  }

  const available = await isWebsiteServiceAvailable()
  if (!available) {
    return NextResponse.rewrite(new URL('/service-expired', request.url))
  }

  const response = NextResponse.next()
  protectPreviewResponse(response.headers, request.cookies.has(PREVIEW_COOKIE))
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}
