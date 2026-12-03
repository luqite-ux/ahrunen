import type { Metadata } from 'next'
import Image from 'next/image'
import { getSiteBundle, publicOriginFromHost } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const origin = publicOriginFromHost()
  return {
    title: 'About',
    description:
      "Company profile of Anhui Runen Environmental Technology Co., Ltd., established 2018 in Lu'an, Anhui: workshop, production lines and R&D partners.",
    alternates: { canonical: `${origin}/about` },
  }
}

export default async function AboutPage() {
  const bundle = await getSiteBundle('en')

  const facts: { label: string; value: string }[] = bundle.companyFacts.length
    ? bundle.companyFacts
    : [
        { label: 'Established', value: bundle.established },
        { label: 'Unified Social Credit Code', value: bundle.uscc },
        { label: 'Workshop area', value: '2,501.7 m²' },
        { label: 'Production base', value: '4,500 m²' },
        { label: "Bachelor's degree ratio", value: '96%' },
        { label: 'Production lines', value: '1 automated + 2 custom' },
        { label: 'Annual output', value: '20 sets / year' },
        { label: 'Lead time', value: '60-80 days' },
      ]

  return (
    <div className="mx-auto w-full max-w-7xl bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">About</p>
      <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">{bundle.legalName}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
        Operating as {bundle.shortBrand} ({bundle.abbr}), we design and fabricate MVR, multi-effect, TVR and extraction/concentration systems for industrial salt recovery and wastewater treatment.
      </p>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] w-full border border-[#e5e5e5] bg-white">
          <Image
            src={bundle.facilityImage || '/images/company/facility.png'}
            alt="Runen Environment facility, Building 13, Liando U Valley"
            fill
            priority
            loading="eager"
            fetchPriority="high"
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <dl className="grid grid-cols-2 gap-px border border-[#e5e5e5] bg-[#e5e5e5]">
          {facts.map((f) => (
            <div key={f.label} className="bg-white p-5">
              <dt className="text-xs text-muted-foreground">{f.label}</dt>
              <dd className="tabular mt-1 break-words text-base font-bold text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-16 grid gap-10 border-t border-[#e5e5e5] pt-12 md:grid-cols-3">
        <section>
          <h2 className="text-lg font-bold text-ink">Location</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{bundle.address}</p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-ink">CNC &amp; Welding Fleet</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            {bundle.cncMachinery.map((m) => (
              <li key={m.model} className="tabular">
                <span className="font-semibold text-ink">{m.model}</span> — {m.function}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-lg font-bold text-ink">R&amp;D partner institutions</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            {bundle.rndPartners.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>
      </div>

      {bundle.workshopGallery.length > 0 && (
        <section aria-label="Production base and fabrication team gallery" className="mt-16 border-t border-[#e5e5e5] pt-12">
          <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">Lu&apos;an Manufacturing Base</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Production bays, heavy vessel assembly &amp; engineering team
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bundle.workshopGallery.map((photo) => (
              <li key={photo.src} className="flex h-full flex-col border border-[#e5e5e5] bg-white">
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#e5e5e5] bg-white">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width:1024px) 32vw, (min-width:640px) 48vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="p-4 text-xs leading-relaxed text-muted-foreground">{photo.caption}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
