import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { PRODUCTS } from '@/lib/catalog-data'

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = PRODUCTS.find((p) => p.slug === slug)
  if (!product) return { title: 'Product Not Found' }
  return {
    title: product.name,
    description: `${product.name} (${product.capacity}) by Runen Environment. ${product.fit}. Fabricated in Titanium TA2, Duplex 2205, 316L & 304.`,
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = PRODUCTS.find((p) => p.slug === slug)
  if (!product) notFound()

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4)

  return (
    <div className="mx-auto w-full max-w-7xl bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <Link href="/products" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-fluid hover:underline">
        <ArrowLeft className="size-3.5" aria-hidden /> All Products
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div className="space-y-4">
          <div className="relative aspect-[4/3] w-full border border-[#e5e5e5] bg-white">
            <Image src={product.img} alt={product.name} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-contain p-4" />
          </div>
          {product.gallery.length > 1 && (
            <ul className="grid grid-cols-3 gap-3">
              {product.gallery.map((g, idx) => (
                <li key={idx} className="relative aspect-[4/3] border border-[#e5e5e5] bg-white">
                  <Image src={g.src} alt={g.alt} fill sizes="180px" className="object-contain p-2" />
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
            <Link
              href={`/contact?product=${product.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Request Technical Proposal <ArrowRight className="size-4" aria-hidden />
            </Link>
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
