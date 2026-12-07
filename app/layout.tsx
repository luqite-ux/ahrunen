import { Suspense } from 'react'
import type { Metadata, Viewport } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Script from 'next/script'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import AnalyticsEventsListener from '@/components/AnalyticsEventsListener'
import HeaderNav from '@/components/HeaderNav'
import MobileNav from '@/components/MobileNav'
import { getCategories, getSiteBundle, publicOriginFromHost } from '@/lib/cms'
import { siteContentMetadata } from '@/lib/site-content/site-content'
import './globals.css'

export const dynamic = 'force-dynamic'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export async function generateMetadata(): Promise<Metadata> {
  const [bundle, scMeta] = await Promise.all([getSiteBundle('en'), siteContentMetadata('/', 'en')])
  const origin = publicOriginFromHost()
  const title = scMeta.title || bundle.seoTitle || 'Runen Environment (ANRE) | Industrial Evaporator & ZLD Systems Manufacturer'
  const description = scMeta.description || bundle.seoDescription
  const ogImage = bundle.slides[0]?.src || bundle.facilityImage || `${origin}/logo.png`

  return {
    metadataBase: new URL(origin),
    title: {
      default: title,
      template: '%s | Runen Environment (ANRE)',
    },
    description,
    keywords: bundle.seoKeywords
      ? bundle.seoKeywords.split(',').map((k) => k.trim()).filter(Boolean)
      : [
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
        ...(bundle.faviconUrl ? [{ url: bundle.faviconUrl, type: 'image/png', sizes: '64x64' }] : []),
        { url: '/icon.png', type: 'image/png', sizes: '64x64' },
        { url: '/favicon.ico', sizes: '48x48' },
      ],
      shortcut: ['/favicon.ico'],
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    openGraph: {
      type: 'website',
      siteName: `${bundle.shortBrand} (${bundle.abbr})`,
      title,
      description,
      url: origin,
      images: [{ url: ogImage, alt: bundle.legalName }],
    },
    robots: scMeta.robots
      ? scMeta.robots
      : {
          index: true,
          follow: true,
          'max-image-preview': 'large',
        },
  }
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [bundle, categories] = await Promise.all([getSiteBundle('en'), getCategories('en')])
  const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com').replace(/\/+$/, '')

  const navItems = bundle.navItems.length
    ? bundle.navItems
    : [
        { id: 'nav-home', label: 'Home', href: '/' },
        { id: 'nav-products', label: 'Products', href: '/products' },
        { id: 'nav-cases', label: 'Cases', href: '/cases' },
        { id: 'nav-apps', label: 'Applications', href: '/applications' },
        { id: 'nav-quality', label: 'Quality', href: '/quality' },
        { id: 'nav-about', label: 'About', href: '/about' },
        { id: 'nav-news', label: 'News', href: '/news' },
        { id: 'nav-contact', label: 'Contact', href: '/contact' },
      ]

  const homeItem = navItems.find((n) => n.href === '/') || { id: 'nav-home', label: 'Home', href: '/' }
  const productsItem = navItems.find((n) => n.href === '/products') || { id: 'nav-products', label: 'Products', href: '/products' }
  const secondaryNav = navItems.filter((n) => n.href !== '/' && n.href !== '/products')

  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable} bg-background`}>
      <body className="min-h-screen bg-white font-sans">
        {bundle.isPreview && (
          <div className="border-b border-[#e5e5e5] bg-white px-4 py-2 text-xs text-ink">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 sm:px-2">
              <span className="font-semibold text-brand">Site Content Preview Mode Active</span>
              <form method="POST" action="/api/site-content/exit-preview">
                <button
                  type="submit"
                  className="rounded-full border border-[#e5e5e5] px-3 py-1 font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  Exit Preview
                </button>
              </form>
            </div>
          </div>
        )}

        <header className="sticky top-0 z-50 border-b border-[#e5e5e5] bg-white/95 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Runen Environment home">
              <Image
                src={bundle.logoUrl || '/logo.png'}
                alt="Runen Environment logo"
                width={64}
                height={48}
                className="h-10 w-auto object-contain"
                loading="eager"
              />
              <span className="hidden flex-col leading-tight sm:flex">
                <span className="text-sm font-bold tracking-tight text-ink">{bundle.shortBrand}</span>
                <span className="tabular text-[10px] tracking-[0.18em] text-muted-foreground">{bundle.abbr}</span>
              </span>
            </Link>

            <Suspense fallback={<div className="hidden lg:block" aria-hidden />}>
              <HeaderNav categories={categories} navItems={navItems} navStyles={bundle.navStyles} />
            </Suspense>

            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="hidden rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:inline-flex"
              >
                Request a Quote
              </Link>
              <Suspense fallback={null}>
                <MobileNav
                  categories={categories.map((c) => ({ label: c.label, href: c.href }))}
                  navItems={navItems}
                  navStyles={bundle.navStyles}
                />
              </Suspense>
            </div>
          </div>
        </header>

        <main>{children}</main>

        <footer className="bg-band text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
            <div className="lg:col-span-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <Image
                  src={bundle.logoUrl || '/logo.png'}
                  alt="Runen Environment logo"
                  width={56}
                  height={42}
                  className="h-9 w-auto rounded bg-white p-1 object-contain"
                />
                <span className="text-base font-bold leading-snug tracking-tight text-white">{bundle.legalName}</span>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
                {bundle.siteDescription ||
                  "Industrial evaporator, crystallizer and concentration systems engineered and fabricated in Lu'an, Anhui for high-salt wastewater treatment and salt recovery."}
              </p>
            </div>

            <div className="lg:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">Products</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {categories.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="text-white/80 transition-colors hover:text-white">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">Company</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {secondaryNav.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/80 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">Contact</p>
              <address className="mt-4 space-y-3 text-sm not-italic text-white/80">
                <p className="flex items-start gap-2.5 leading-relaxed">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden />
                  <span>{bundle.address}</span>
                </p>
                <p className="flex items-center gap-2.5 tabular">
                  <Phone className="size-4 shrink-0 text-emerald-400" aria-hidden />
                  <span>
                    {bundle.mobilePhone} &nbsp;/&nbsp; {bundle.landlinePhone}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="size-4 shrink-0 text-emerald-400" aria-hidden />
                  <a href={`mailto:${bundle.email || 'info@runenevaporator.com'}`} className="hover:text-white hover:underline">
                    {bundle.email || 'info@runenevaporator.com'}
                  </a>
                </p>
              </address>
            </div>
          </div>
          <div className="border-t border-white/15">
            <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-white/65 sm:px-6 lg:px-8">
              &copy; {new Date().getFullYear()} {bundle.legalName}. All rights reserved.
            </p>
          </div>
        </footer>

        {!bundle.isPreview && (
          <>
            <Script src={`${adminUrl}/api/public/analytics.js?tenantId=${encodeURIComponent(bundle.tenantId)}`} strategy="afterInteractive" />
            <AnalyticsEventsListener />
          </>
        )}
      </body>
    </html>
  )
}
