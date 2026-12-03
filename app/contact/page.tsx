import type { Metadata } from 'next'
import Image from 'next/image'
import InquiryRfqForm from '@/components/InquiryRfqForm'
import { getProducts, getSiteBundle, publicOriginFromHost } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const origin = publicOriginFromHost()
  return {
    title: 'Contact',
    description:
      'Request an engineering proposal for MVR, multi-effect, TVR or concentration evaporators from Anhui Runen Environmental Technology.',
    alternates: { canonical: `${origin}/contact` },
  }
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; alloy?: string }>
}) {
  const [params, bundle, products] = await Promise.all([searchParams, getSiteBundle('en'), getProducts('en')])
  const matchedProduct = products.find((p) => p.slug === params.product)?.name ?? ''
  const presetAlloy = params.alloy ?? ''

  return (
    <div className="mx-auto w-full max-w-7xl bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">Contact</p>
      <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Talk to our engineering team
      </h1>
      <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.25fr_1fr]">
        <InquiryRfqForm
          formId="contact-page-rfq"
          seriesNames={products.map((p) => p.name)}
          presetSeries={matchedProduct}
          presetAlloy={presetAlloy}
          mobilePhone={bundle.mobilePhone}
        />

        <aside className="space-y-6 text-sm lg:sticky lg:top-24 lg:self-start">
          <div className="space-y-6 border border-[#e5e5e5] bg-white p-6">
            <div>
              <h2 className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Phone</h2>
              <p className="tabular mt-2 text-base font-medium text-ink">{bundle.mobilePhone}</p>
              <p className="tabular text-base font-medium text-ink">{bundle.landlinePhone}</p>
            </div>
            <div>
              <h2 className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Address</h2>
              <p className="mt-2 leading-relaxed text-ink">{bundle.address}</p>
            </div>
            <div>
              <h2 className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Email</h2>
              <p className="mt-2 text-ink">
                <a href={`mailto:${bundle.email || 'info@runenevaporator.com'}`} className="hover:text-brand hover:underline">
                  {bundle.email || 'info@runenevaporator.com'}
                </a>
              </p>
            </div>
            {bundle.legacySite && (
              <div>
                <h2 className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Legacy portal</h2>
                <p className="mt-2 text-ink">{bundle.legacySite}</p>
              </div>
            )}
          </div>

          <figure className="overflow-hidden border border-[#e5e5e5] bg-white">
            <div className="relative aspect-[16/10] w-full bg-white">
              <Image
                src={bundle.facilityImage || '/images/company/facility.png'}
                alt="Anhui Runen Environmental Technology facility at Building 13, Liando U Valley"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e5e5e5] bg-white px-4 py-3 text-xs text-muted-foreground">
              <span className="font-semibold text-ink">Lu&apos;an Manufacturing Base</span>
              <span className="tabular">4,500 m² base · 2,501.7 m² workshop</span>
            </figcaption>
          </figure>

          <div className="border border-[#e5e5e5] bg-white p-6">
            <h2 className="tabular text-xs font-semibold uppercase tracking-[0.18em] text-fluid">Engineering Sizing Inputs</h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Sharing these parameters lets our process team prepare a preliminary heat-and-mass balance and alloy outline faster:
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-ink">
              <li className="flex items-start gap-2.5">
                <span className="tabular mt-0.5 font-semibold text-brand">01</span>
                <span>Target evaporation rate (50 to 30,000 kg/h) and daily operating hours</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="tabular mt-0.5 font-semibold text-brand">02</span>
                <span>Feed TDS, salt species (NaCl, Na₂SO₄, NH₄Cl), chloride level, and pH</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="tabular mt-0.5 font-semibold text-brand">03</span>
                <span>Preferred utility source (electric MVR or plant steam multi-effect / TVR)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="tabular mt-0.5 font-semibold text-brand">04</span>
                <span>Discharge requirement (concentrate, wet cake, or centrifuged dry salt)</span>
              </li>
            </ul>
            <p className="tabular mt-5 border-t border-[#e5e5e5] pt-4 text-[11px] text-muted-foreground">
              Annual capacity ~20 engineered sets · Standard fabrication 60–80 days · Witnessed FAT before dispatch
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
