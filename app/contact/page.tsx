import type { Metadata } from 'next'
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
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <InquiryRfqForm
          formId="contact-page-rfq"
          seriesNames={products.map((p) => p.name)}
          presetSeries={matchedProduct}
          presetAlloy={presetAlloy}
          mobilePhone={bundle.mobilePhone}
        />

        <aside className="space-y-8 text-sm">
          <div>
            <h2 className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Phone</h2>
            <p className="tabular mt-2 text-base text-ink">{bundle.mobilePhone}</p>
            <p className="tabular text-base text-ink">{bundle.landlinePhone}</p>
          </div>
          <div>
            <h2 className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Address</h2>
            <p className="mt-2 leading-relaxed text-ink">{bundle.address}</p>
          </div>
          <div>
            <h2 className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Email</h2>
            <p className="mt-2 text-muted-foreground">{bundle.email || 'Dedicated corporate email pending formal domain provisioning'}</p>
          </div>
          {bundle.legacySite && (
            <div>
              <h2 className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Legacy portal</h2>
              <p className="mt-2 text-ink">{bundle.legacySite}</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
