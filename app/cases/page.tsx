import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getSiteBundle, publicOriginFromHost } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const origin = publicOriginFromHost()
  return {
    title: 'Engineering Cases',
    description:
      'Engineering case studies, overseas FAT acceptances, and cooperative industrial client installations by Runen Environment.',
    alternates: { canonical: `${origin}/cases` },
  }
}

export default async function CasesPage() {
  const bundle = await getSiteBundle('en')

  return (
    <div className="mx-auto w-full max-w-7xl bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">Cases</p>
      <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Engineering case studies and export delivery
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
        Field installations across electronics RO reject, battery materials, metallurgy, power FGD, agrochemical salt recovery, and overseas skid exports.
      </p>

      <ul className="mt-12 grid gap-px border border-[#e5e5e5] bg-[#e5e5e5] md:grid-cols-2 lg:grid-cols-3">
        {bundle.cases.map((cs, idx) => (
          <li key={cs.id} className="flex flex-col bg-white">
            <div className="relative aspect-[4/3] w-full bg-white">
              <Image
                src={cs.img}
                alt={cs.alt}
                fill
                priority={idx === 0}
                loading={idx === 0 ? 'eager' : undefined}
                fetchPriority={idx === 0 ? 'high' : undefined}
                sizes="(min-width:1024px) 33vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col border-t border-[#e5e5e5] bg-white p-6">
              <p className="tabular text-xs font-medium text-fluid">{cs.sector}</p>
              <h2 className="mt-1.5 text-lg font-bold text-ink">{cs.client}</h2>
              <p className="mt-1 text-xs font-semibold text-ink">{cs.system}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{cs.summary}</p>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-20 border-t border-[#e5e5e5] pt-14" aria-labelledby="partners-list-h">
        <h2 id="partners-list-h" className="text-2xl font-bold tracking-tight text-ink">
          Cooperative clients &amp; reference deployments
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 bg-white sm:grid-cols-3 lg:grid-cols-5">
          {bundle.clients.map((c) => (
            <li key={c} className="flex min-h-16 items-center justify-center border border-[#e5e5e5] bg-white px-4 text-center text-sm font-semibold text-ink">
              {c}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 grid items-center gap-10 border-t border-[#e5e5e5] pt-16 lg:grid-cols-2" aria-labelledby="russia-h">
        <div className="relative aspect-[4/3] w-full border border-[#e5e5e5] bg-white">
          <Image
            src={bundle.russiaFatVesselsImage || '/images/cases/case-russia-fat-vessels.jpg'}
            alt="Fabricated titanium evaporator vessels inspected prior to export delivery"
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="tabular text-xs uppercase tracking-[0.2em] text-fluid">Export delivery</p>
          <h2 id="russia-h" className="mt-3 text-3xl font-bold tracking-tight text-ink">
            Witnessed Factory Acceptance Testing before dispatch
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Evaporator towers, tube bundles, and control cabinets complete dimensional, NDT, and hydrostatic acceptance testing at our Lu&apos;an workshop before flatbed export crating.
          </p>
          <Link href="/quality" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-fluid hover:underline">
            Review FAT workflow <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  )
}
