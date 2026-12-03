'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

interface NavLink {
  label: string
  href: string
}

export default function MobileNav({
  categories,
  links,
}: {
  categories: { label: string; href: string }[]
  links: NavLink[]
}) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="flex size-10 items-center justify-center rounded-md border border-[#e5e5e5] bg-white text-ink transition-colors hover:border-brand hover:text-brand"
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>

      {open && (
        <div className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[#e5e5e5] bg-white px-4 pb-6 pt-2 shadow-[0_18px_40px_-20px_rgba(15,23,42,0.2)]">
          <nav aria-label="Mobile" className="flex flex-col">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="border-b border-[#e5e5e5] py-3 text-base font-medium text-ink"
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={() => setOpen(false)}
              className="border-b border-[#e5e5e5] py-3 text-base font-medium text-ink"
            >
              Products
            </Link>
            <ul className="border-b border-[#e5e5e5] py-1 pl-4">
              {categories.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-sm text-muted-foreground hover:text-brand"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#e5e5e5] py-3 text-base font-medium text-ink"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-5 rounded-full bg-brand px-5 py-3 text-center text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Request a Quote
            </Link>
          </nav>
        </div>
      )}
    </div>
  )
}
