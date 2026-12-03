import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getSiteBundle, publicOriginFromHost } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const origin = publicOriginFromHost()
  return {
    title: 'Applications',
    description:
      'Industrial wastewater treatment, salt separation, solvent recovery and ZLD application sectors served by Runen Environment.',
    alternates: { canonical: `${origin}/applications` },
  }
}

export default async function ApplicationsPage() {
  const bundle = await getSiteBundle('en')

  return (
    <div className="mx-auto w-full max-w-7xl bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">Applications</p>
      <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Industrial wastewater &amp; salt-recovery scenarios
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
        Feed water chemistry, chloride tolerance, boiling point elevation, and solid suspension determine evaporator metallurgy and staging across our eight industrial segments.
      </p>

      <ul className="mt-12 grid gap-px border border-[#e5e5e5] bg-[#e5e5e5] md:grid-cols-2">
        {bundle.sectors.map((s, idx) => (
          <li key={s.id} className="flex flex-col justify-between bg-white p-6 sm:p-8">
            <div>
              <p className="tabular text-xs font-semibold text-fluid">Sector {String(idx + 1).padStart(2, '0')}</p>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-ink">{s.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.feedChallenge}</p>
            </div>
            <dl className="mt-6 grid grid-cols-1 gap-2 border-t border-[#e5e5e5] pt-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Recommended series</dt>
                <dd className="mt-1 font-semibold text-ink">{s.recommendedSeries}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Typical alloys</dt>
                <dd className="tabular mt-1 font-semibold text-ink">{s.alloys}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-muted-foreground">Cooperative references</dt>
                <dd className="mt-1 font-medium text-ink">{s.referenceClients}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border border-[#e5e5e5] bg-white p-6 sm:p-8">
        <div>
          <p className="text-lg font-bold text-ink">Evaluate capacity &amp; alloy live</p>
          <p className="mt-1 text-sm text-muted-foreground">Configure your brine duty step-by-step in our Three.js simulator or submit feed parameters.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/#interactive-3d-simulator"
            className="inline-flex items-center gap-2 rounded-full border border-[#e5e5e5] px-5 py-2.5 text-sm font-semibold text-ink hover:border-brand hover:text-brand"
          >
            3D Configurator
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            Request Engineering Quote <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  )
}
