import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start bg-white px-4 py-24 sm:px-6 lg:px-8">
      <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Page not found</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        The requested engineering page could not be located. Return to our homepage or evaporator catalog.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover">
          Homepage
        </Link>
        <Link href="/products" className="rounded-full border border-[#e5e5e5] bg-white px-6 py-2.5 text-sm font-semibold text-ink hover:border-brand hover:text-brand">
          Browse Products
        </Link>
      </div>
    </div>
  )
}
