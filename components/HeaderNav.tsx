'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { ChevronDown } from 'lucide-react'
import type { CategoryItem, NavItem } from '@/lib/cms-types'
import { getTypoStyle } from '@/lib/font-map'

export default function HeaderNav({
  categories,
  navItems,
  navStyles,
}: {
  categories: CategoryItem[]
  navItems: NavItem[]
  navStyles?: Record<string, unknown>
}) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const hoverOpenedAtRef = useRef<number>(0)
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const searchKey = searchParams?.toString() ?? ''

  useEffect(() => {
    setOpen(false)
  }, [pathname, searchKey])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const homeItem = navItems.find((n) => n.href === '/') || { id: 'nav-home', label: 'Home', href: '/' }
  const productsItem = navItems.find((n) => n.href === '/products') || { id: 'nav-products', label: 'Products', href: '/products' }
  const secondaryNav = navItems.filter((n) => n.href !== '/' && n.href !== '/products')

  const isNavActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }
  const productsActive = isNavActive('/products')

  return (
    <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
      <Link
        href={homeItem.href}
        aria-current={isNavActive(homeItem.href) ? 'page' : undefined}
        style={getTypoStyle(navStyles, `items.${homeItem.id}.label`)}
        className={`hq-typography rounded-md px-3 py-2 text-sm transition-colors ${
          isNavActive(homeItem.href)
            ? 'bg-brand/10 font-semibold text-brand'
            : 'font-medium text-ink hover:text-brand'
        }`}
      >
        {homeItem.label}
      </Link>

      <div
        ref={containerRef}
        className="relative"
        onMouseEnter={() => {
          if (!open) {
            hoverOpenedAtRef.current = Date.now()
            setOpen(true)
          }
        }}
        onMouseLeave={() => {
          hoverOpenedAtRef.current = 0
          setOpen(false)
        }}
      >
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          aria-haspopup="menu"
          aria-controls="desktop-products-menu"
          aria-current={productsActive ? 'page' : undefined}
          onClick={() => {
            if (Date.now() - hoverOpenedAtRef.current < 450) return
            setOpen((v) => !v)
          }}
          style={getTypoStyle(navStyles, `items.${productsItem.id}.label`)}
          className={`hq-typography flex items-center gap-1 rounded-md px-3 py-2 text-sm transition-colors ${
            productsActive || open
              ? 'bg-brand/10 font-semibold text-brand'
              : 'font-medium text-ink hover:text-brand'
          }`}
        >
          <span>{productsItem.label}</span>
          <ChevronDown className={`size-3.5 transition-transform ${open ? 'rotate-180 text-brand' : productsActive ? 'text-brand' : ''}`} aria-hidden />
        </button>

        {open && (
          <div
            id="desktop-products-menu"
            role="menu"
            className="absolute left-1/2 top-full z-50 w-[26rem] -translate-x-1/2 pt-2"
          >
            <ul className="rounded-lg border border-[#e5e5e5] bg-white p-2 shadow-[0_18px_40px_-20px_rgba(15,23,42,0.25)]">
              {categories.map((c) => (
                <li key={c.href} role="none">
                  <Link
                    role="menuitem"
                    href={c.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2.5 transition-colors hover:text-brand focus-visible:text-brand"
                  >
                    <span className="block text-sm font-semibold text-ink">{c.label}</span>
                    <span className="block text-xs text-muted-foreground">{c.shortNote}</span>
                  </Link>
                </li>
              ))}
              <li role="none" className="mt-1 border-t border-[#e5e5e5] pt-1">
                <Link
                  role="menuitem"
                  href="/products"
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-xs font-semibold text-fluid hover:underline"
                >
                  View all products and comparison table
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>

      {secondaryNav.map((l) => {
        const active = isNavActive(l.href)
        return (
          <Link
            key={l.id || l.href}
            href={l.href}
            aria-current={active ? 'page' : undefined}
            style={getTypoStyle(navStyles, `items.${l.id}.label`)}
            className={`hq-typography rounded-md px-3 py-2 text-sm transition-colors ${
              active
                ? 'bg-brand/10 font-semibold text-brand'
                : 'font-medium text-ink hover:text-brand'
            }`}
          >
            {l.label}
          </Link>
        )
      })}
    </nav>
  )
}
