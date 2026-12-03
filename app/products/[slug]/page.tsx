import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import InquiryRfqForm from '@/components/InquiryRfqForm'
import { getProductBySlug, getProducts, getSiteBundle, publicOriginFromHost } from '@/lib/cms'
import { buildB2BProductSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { adapterConfig } from '@/lib/site-content/site-content'
import { loadEntryRedirect } from '@/lib/site-content/transport'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const [bundle, product] = await Promise.all([getSiteBundle('en'), getProductBySlug(slug, 'en')])
  if (!product) return { title: 'Product Not Found' }
  const origin = publicOriginFromHost()
  const title = product.seoTitle || product.name
  const description =
    product.seoDescription ||
    `${product.name} (${product.capacity}) engineered by ${bundle.shortBrand}. ${product.fit}. Fabricated in Titanium TA2, Duplex 2205, 316L & 304.`

  return {
    title,
    description,
    alternates: { canonical: `${origin}/products/${product.slug}` },
    openGraph: {
      type: 'website',
      title,
      description,
      url: `${origin}/products/${product.slug}`,
      images: product.img ? [{ url: product.img, alt: product.name }] : undefined,
    },
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [bundle, product, allProducts] = await Promise.all([
    getSiteBundle('en'),
    getProductBySlug(slug, 'en'),
    getProducts('en'),
  ])

  if (!product) {
    let targetSlug: string | null = null
    try {
      targetSlug = await loadEntryRedirect(adapterConfig(), 'product', slug)
    } catch {
      targetSlug = null
    }
    if (targetSlug && targetSlug !== slug) {
      permanentRedirect(`/products/${encodeURIComponent(targetSlug)}`)
    }
    notFound()
  }

  const origin = publicOriginFromHost()
  const related = allProducts.filter((p) => p.slug !== product.slug).slice(0, 4)

  const productSchema = buildB2BProductSchema({
    name: product.name,
    sku: product.model || product.slug,
    url: `${origin}/products/${product.slug}`,
    image: product.gallery.length ? product.gallery.map((g) => g.src) : product.img,
    brandName: `${bundle.shortBrand} (${bundle.abbr})`,
    manufacturerName: bundle.legalName,
    description: product.summary || product.fit,
    category: product.categoryLabel || 'Industrial Evaporator Systems',
    additionalProperty: [
      ...(product.capacity ? [{ name: 'Evaporation Capacity', value: product.capacity }] : []),
      ...(product.weightSpec ? [{ name: 'Reference Scale / Weight', value: product.weightSpec }] : []),
      ...(product.alloys.length ? [{ name: 'Wetted Alloys', value: product.alloys.join(', ') }] : []),
      ...product.specs.map((s) => ({ name: s.label, value: s.value })),
    ],
  })

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${origin}/` },
    { name: 'Products', url: `${origin}/products` },
    { name: product.name, url: `${origin}/products/${product.slug}` },
  ])

  return (
    <div className="mx-auto w-full max-w-7xl bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }} />

      <Link href="/products" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-fluid hover:underline">
        <ArrowLeft className="size-3.5" aria-hidden /> All Products
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div className="space-y-4">
          <div className="relative aspect-[4/3] w-full border border-[#e5e5e5] bg-white">
            <Image src={product.img} alt={product.name} fill priority loading="eager" fetchPriority="high" sizes="(min-width:1024px) 50vw, 100vw" className="object-contain p-4" />
          </div>
          {product.gallery.length > 1 && (
            <ul className="grid grid-cols-3 gap-3">
              {product.gallery.map((g, idx) => (
                <li key={idx} className="relative aspect-[4/3] border border-[#e5e5e5] bg-white">
                  <Image src={g.src} alt={g.alt || product.name} fill sizes="180px" className="object-contain p-2" />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <p className="tabular text-xs font-medium uppercase tracking-[0.18em] text-fluid">{product.categoryLabel}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{product.name}</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">{product.summary}</p>

          <dl className="mt-8 grid grid-cols-2 gap-px border border-[#e5e5e5] bg-[#e5e5e5]">
            <div className="bg-white p-4">
              <dt className="text-xs text-muted-foreground">Capacity</dt>
              <dd className="tabular mt-1 font-bold text-ink">{product.capacity}</dd>
            </div>
            <div className="bg-white p-4">
              <dt className="text-xs text-muted-foreground">Minimum Order</dt>
              <dd className="tabular mt-1 font-bold text-ink">{product.moq}</dd>
            </div>
            <div className="bg-white p-4">
              <dt className="text-xs text-muted-foreground">Lead Time</dt>
              <dd className="tabular mt-1 font-bold text-ink">{product.leadTime}</dd>
            </div>
            <div className="bg-white p-4">
              <dt className="text-xs text-muted-foreground">Reference Weight</dt>
              <dd className="tabular mt-1 font-bold text-ink">{product.weightSpec}</dd>
            </div>
          </dl>

          <div className="mt-8 border border-[#e5e5e5] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-fluid">Process sequence</p>
            <ul className="mt-3 space-y-2.5 text-sm text-ink">
              {product.processFlow.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#product-rfq"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Request Technical Proposal <ArrowRight className="size-4" aria-hidden />
            </a>
            <Link
              href="/#interactive-3d-simulator"
              className="inline-flex items-center gap-2 rounded-full border border-[#e5e5e5] bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-brand hover:text-brand"
            >
              Open 3D Configurator
            </Link>
          </div>
        </div>
      </div>

      <section className="mt-16 border-t border-[#e5e5e5] pt-12" aria-labelledby="specs-h">
        <h2 id="specs-h" className="text-2xl font-bold tracking-tight text-ink">Engineering specifications</h2>
        <div className="mt-6 overflow-hidden border border-[#e5e5e5] bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <tbody>
              {product.specs.map((row) => (
                <tr key={row.label} className="border-b border-[#e5e5e5] last:border-0">
                  <th scope="row" className="w-1/3 bg-white p-4 font-semibold text-ink">
                    {row.label}
                  </th>
                  <td className="bg-white p-4 text-muted-foreground">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="product-rfq" className="mt-16 grid gap-10 border-t border-[#e5e5e5] pt-12 lg:grid-cols-[0.9fr_1.3fr]" aria-labelledby="product-rfq-h">
        <div>
          <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">Direct RFQ</p>
          <h2 id="product-rfq-h" className="mt-2 text-2xl font-bold tracking-tight text-ink">
            Request proposal for {product.name}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Provide feed TDS, chloride levels, pH, target evaporation capacity and available steam/power utilities for preliminary process sizing.
          </p>
          <dl className="mt-6 space-y-2 text-sm text-muted-foreground">
            <div>
              <dt className="tabular inline text-xs uppercase tracking-[0.16em]">Phone: </dt>
              <dd className="tabular inline text-ink">{bundle.mobilePhone}</dd>
            </div>
            <div>
              <dt className="tabular inline text-xs uppercase tracking-[0.16em]">Base capacity: </dt>
              <dd className="tabular inline text-ink">{product.capacity}</dd>
            </div>
          </dl>
        </div>
        <InquiryRfqForm
          formId={`product-${product.slug}-rfq`}
          seriesNames={allProducts.map((p) => p.name)}
          presetSeries={product.name}
          presetAlloy={product.alloys[0] || ''}
          compact={true}
          mobilePhone={bundle.mobilePhone}
        />
      </section>

      <section className="mt-16 border-t border-[#e5e5e5] pt-12" aria-labelledby="related-h">
        <h2 id="related-h" className="text-2xl font-bold tracking-tight text-ink">Other platforms</h2>
        <ul className="mt-6 grid gap-px border border-[#e5e5e5] bg-[#e5e5e5] sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => (
            <li key={r.slug} className="bg-white">
              <Link href={`/products/${r.slug}`} className="group flex h-full flex-col bg-white p-4">
                <div className="relative aspect-[4/3] w-full bg-white">
                  <Image src={r.img} alt={r.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-contain p-2" />
                </div>
                <p className="tabular mt-3 text-xs text-fluid">{r.capacity}</p>
                <p className="mt-1 text-sm font-bold text-ink group-hover:text-brand">{r.name}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
