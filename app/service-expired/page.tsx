import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Service Notice',
  robots: { index: false, follow: false },
}

export default function ServiceExpiredPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start bg-white px-4 py-24 sm:px-6 lg:px-8">
      <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">Service Notice</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">Website service temporarily unavailable</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Website hosting service is currently suspended or under administrative maintenance. Please contact your site administrator.
      </p>
      <Link
        href="/admin/login"
        className="mt-6 inline-flex items-center border border-[#d4d4d4] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:border-brand hover:text-brand"
      >
        Administrator Login
      </Link>
    </div>
  )
}
