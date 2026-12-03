import { NextResponse, type NextRequest } from 'next/server'
import { isWebsiteServiceAvailable } from '@/lib/service-status'
import { protectPreviewResponse } from '@/lib/site-content/preview-protection'

const SESSION_COOKIE = 'hq_admin_session'
const PREVIEW_COOKIE = '__Host-hq-site-preview'

function isBypassPath(pathname: string): boolean {
  return (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/images/') ||
    pathname === '/favicon.ico' ||
    pathname === '/icon.png' ||
    pathname === '/apple-icon.png' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    pathname === '/service-expired' ||
    /\.(?:png|jpg|jpeg|webp|svg|ico|css|js|map|txt|xml)$/i.test(pathname)
  )
}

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

  if (isBypassPath(pathname)) {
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
