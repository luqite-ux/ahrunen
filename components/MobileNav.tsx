'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import type { NavItem } from '@/lib/cms-types'
import { getTypoStyle } from '@/lib/font-map'

export default function MobileNav({
  categories,
  navItems,
  navStyles,
}: {
  categories: { label: string; href: string }[]
  navItems: NavItem[]
  navStyles?: Record<string, unknown>
}) {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const searchKey = searchParams?.toString() ?? ''

  useEffect(() => {
    setOpen(false)
  }, [pathname, searchKey])

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = ''
      return
    }
    document.body.style.overflow = 'hidden'
    const onPointerDown = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const homeItem = navItems.find((n) => n.href === '/') || { id: 'nav-home', label: 'Home', href: '/' }
  const productsItem = navItems.find((n) => n.href === '/products') || { id: 'nav-products', label: 'Products', href: '/products' }
  const otherItems = navItems.filter((n) => n.href !== '/' && n.href !== '/products')

  return (
    <div ref={wrapperRef} className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="flex size-10 items-center justify-center rounded-md border border-[#e5e5e5] bg-white text-ink transition-colors hover:border-brand hover:text-brand"
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>

      {open && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[#e5e5e5] bg-white px-4 pb-6 pt-2 shadow-[0_18px_40px_-20px_rgba(15,23,42,0.2)]"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            <Link
              href={homeItem.href}
              onClick={() => setOpen(false)}
              style={getTypoStyle(navStyles, `items.${homeItem.id}.label`)}
              className={`hq-typography border-b border-[#e5e5e5] py-3 text-base ${
                pathname === '/' ? 'font-semibold text-brand' : 'font-medium text-ink'
              }`}
            >
              {homeItem.label}
            </Link>
            <Link
              href={productsItem.href}
              onClick={() => setOpen(false)}
              style={getTypoStyle(navStyles, `items.${productsItem.id}.label`)}
              className={`hq-typography border-b border-[#e5e5e5] py-3 text-base ${
                pathname.startsWith('/products') ? 'font-semibold text-brand' : 'font-medium text-ink'
              }`}
            >
              {productsItem.label}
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
            {otherItems.map((l) => {
              const active = pathname === l.href || pathname.startsWith(`${l.href}/`)
              return (
                <Link
                  key={l.id || l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={getTypoStyle(navStyles, `items.${l.id}.label`)}
                  className={`hq-typography border-b border-[#e5e5e5] py-3 text-base ${
                    active ? 'font-semibold text-brand' : 'font-medium text-ink'
                  }`}
                >
                  {l.label}
                </Link>
              )
            })}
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
