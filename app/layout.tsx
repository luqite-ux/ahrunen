import type { Metadata, Viewport } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import { ChevronDown } from 'lucide-react'
import MobileNav from '@/components/MobileNav'
import { BRAND, PRODUCT_CATEGORIES } from '@/lib/catalog-data'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  title: {
    default: 'Runen Environment (ANRE) | Industrial Evaporator & ZLD Systems Manufacturer',
    template: '%s | Runen Environment (ANRE)',
  },
  description:
    'Anhui Runen Environmental Technology Co., Ltd. designs and fabricates MVR, multi-effect and TVR evaporators, crystallizers and concentration systems in titanium, duplex 2205 and 316L for high-salt wastewater and salt recovery.',
  keywords: [
    'MVR evaporator',
    'multi-effect evaporator',
    'TVR evaporator',
    'zero liquid discharge',
    'high-salt wastewater',
    'salt crystallization',
    'titanium evaporator',
  ],
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png', sizes: '64x64' },
      { url: '/favicon.ico', sizes: '48x48' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

const navLinks = [
  { label: 'Cases', href: '/cases' },
  { label: 'Applications', href: '/applications' },
  { label: 'Quality', href: '/quality' },
  { label: 'About', href: '/about' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
]

function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e5e5] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Runen Environment home">
          <Image src="/logo.png" alt="Runen Environment logo" width={64} height={48} className="h-10 w-auto object-contain" priority />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-bold tracking-tight text-ink">{BRAND.shortEn}</span>
            <span className="tabular text-[10px] tracking-[0.18em] text-muted-foreground">{BRAND.abbr}</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <Link href="/" className="rounded-md px-3 py-2 text-sm font-medium text-ink transition-colors hover:text-brand">
            Home
          </Link>
          <div className="group relative">
            <Link
              href="/products"
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-ink transition-colors hover:text-brand"
            >
              Products <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />
            </Link>
            <div className="invisible absolute left-1/2 top-full w-[26rem] -translate-x-1/2 pt-2 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-lg border border-[#e5e5e5] bg-white p-2 shadow-[0_18px_40px_-20px_rgba(15,23,42,0.25)]">
                {PRODUCT_CATEGORIES.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="block rounded-md px-3 py-2.5 transition-colors hover:text-brand focus-visible:text-brand">
                      <span className="block text-sm font-semibold text-ink">{c.label}</span>
                      <span className="block text-xs text-muted-foreground">{c.shortNote}</span>
                    </Link>
                  </li>
                ))}
                <li className="mt-1 border-t border-[#e5e5e5] pt-1">
                  <Link href="/products" className="block rounded-md px-3 py-2 text-xs font-semibold text-fluid hover:underline">
                    View all products and comparison table
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-md px-3 py-2 text-sm font-medium text-ink transition-colors hover:text-brand">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:inline-flex"
          >
            Request a Quote
          </Link>
          <MobileNav
            categories={PRODUCT_CATEGORIES.map((c) => ({ label: c.label, href: c.href }))}
            links={navLinks}
          />
        </div>
      </div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="bg-band text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src="/logo.png" alt="Runen Environment logo" width={56} height={42} className="h-9 w-auto rounded bg-white p-1 object-contain" />
            <span className="text-lg font-bold tracking-tight text-white">{BRAND.legalEn}</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
            Industrial evaporator, crystallizer and concentration systems engineered and fabricated in Lu&apos;an, Anhui for high-salt wastewater treatment and salt recovery.
          </p>
          <address className="mt-6 space-y-1 text-sm not-italic text-white/75">
            <p>{BRAND.address}</p>
            <p className="tabular">{BRAND.mobilePhone} &nbsp;/&nbsp; {BRAND.landlinePhone}</p>
            <p>{BRAND.emailPendingNote}</p>
            <p>Legacy portal: {BRAND.legacySite}</p>
          </address>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">Products</p>
          <ul className="mt-4 space-y-2 text-sm">
            {PRODUCT_CATEGORIES.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="text-white/80 transition-colors hover:text-white">{c.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">Company</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { label: 'Cases', href: '/cases' },
              { label: 'Applications', href: '/applications' },
              { label: 'Quality', href: '/quality' },
              { label: 'About', href: '/about' },
              { label: 'News', href: '/news' },
              { label: 'Contact', href: '/contact' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 transition-colors hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-white/65 sm:px-6 lg:px-8">
          &copy; {new Date().getFullYear()} {BRAND.legalEn} All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable} bg-background`}>
      <body className="min-h-screen bg-white font-sans">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
