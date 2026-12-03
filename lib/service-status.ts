export const SERVICE_GUARD_VERSION = 1

export function isServiceGuardExcludedPath(pathname: string): boolean {
  return (
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/images/') ||
    pathname === '/favicon.ico' ||
    pathname === '/icon.png' ||
    pathname === '/apple-icon.png' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    pathname === '/service-expired' ||
    /\.(?:png|jpg|jpeg|webp|svg|ico|css|js|map|txt|xml|woff2?)$/i.test(pathname)
  )
}

export async function isWebsiteServiceAvailable(): Promise<boolean> {
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com').replace(/\/+$/, '')
  if (!tenantId || !adminUrl) return true

  try {
    const response = await fetch(`${adminUrl}/api/public/service-status/${encodeURIComponent(tenantId)}`, {
      method: 'GET',
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(1500),
    })
    if (response.status !== 200) return true
    const data = (await response.json()) as { version?: unknown; available?: unknown; status?: unknown }
    if (data?.version !== 1) return true
    if (data.available === false && data.status === 'expired') return false
    return true
  } catch {
    return true
  }
}
