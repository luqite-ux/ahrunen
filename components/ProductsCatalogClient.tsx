'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import type { CategoryItem, ProductItem } from '@/lib/cms-types'

const ALLOYS = ['TA2 Titanium', 'Duplex 2205', '316L Stainless', '304 Stainless', 'Monel']

const BANDS = [
  { id: 'all', label: 'Any capacity', test: () => true },
  { id: 'small', label: 'Up to 500 kg/h', test: (c: number | null) => c !== null && c <= 500 },
  { id: 'mid', label: '501 - 2,000 kg/h', test: (c: number | null) => c !== null && c > 500 && c <= 2000 },
  { id: 'large', label: '2,001 - 5,000 kg/h', test: (c: number | null) => c !== null && c > 2000 && c <= 5000 },
  { id: 'xl', label: 'Above 5,000 kg/h', test: (c: number | null) => c !== null && c > 5000 },
]

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
        active ? 'border-brand bg-brand text-white' : 'border-[#e5e5e5] bg-white text-ink hover:border-brand hover:text-brand'
      }`}
    >
      {children}
    </button>
  )
}

const CAT_ALIASES: Record<string, string> = {
  'mvr-evaporators': 'mvr',
  'multi-effect-evaporators': 'multi',
  'tvr-evaporators': 'tvr',
  'extraction-concentration': 'extraction',
}

function Catalog({ categories, products }: { categories: CategoryItem[]; products: ProductItem[] }) {
  const params = useSearchParams()
  const catOptions = [{ id: 'all', slug: 'all', label: 'All Products' }, ...categories]
  const resolveCat = (raw: string | null) => {
    const mapped = CAT_ALIASES[raw ?? ''] ?? (raw ?? 'all')
    return catOptions.some((c) => c.slug === mapped) ? mapped : 'all'
  }
  const [category, setCategory] = useState<string>(() => resolveCat(params.get('category')))
  useEffect(() => {
    setCategory(resolveCat(params.get('category')))
  }, [params, categories])
  const [band, setBand] = useState('all')
  const [alloy, setAlloy] = useState<string>('Any')

  const list = useMemo(() => {
    const b = BANDS.find((x) => x.id === band)!
    return products.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (band === 'all' || b.test(p.maxKgh)) &&
        (alloy === 'Any' || p.alloys.includes(alloy)),
    )
  }, [products, category, band, alloy])

  const detailHref = (slug: string) => `/products/${slug}`
  const quoteHref = (slug: string) => `/contact?product=${slug}${alloy !== 'Any' ? `&alloy=${encodeURIComponent(alloy)}` : ''}`

  return (
    <div className="mx-auto w-full max-w-7xl bg-white px-4 py-6 sm:px-6 sm:py-20 lg:px-8">
      <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">Products</p>
      <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Evaporators, crystallizers and concentration systems
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
        Filter by technology series, evaporation rate, and wetted alloy. Click any model card for full parametric specs.
      </p>

      <div className="mt-5 space-y-3 border-y border-[#e5e5e5] py-3.5 sm:mt-10 sm:space-y-5 sm:py-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
          {catOptions.map((c) => (
            <Pill key={c.slug} active={category === c.slug} onClick={() => setCategory(c.slug)}>
              {c.label}
            </Pill>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Capacity">
          {BANDS.map((b) => (
            <Pill key={b.id} active={band === b.id} onClick={() => setBand(b.id)}>
              {b.label}
            </Pill>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Alloy">
          {['Any', ...ALLOYS].map((a) => (
            <Pill key={a} active={alloy === a} onClick={() => setAlloy(a)}>
              {a === 'Any' ? 'Any alloy' : a}
            </Pill>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          No models match the active filters. Reset category or capacity, or contact engineering for a bespoke flowsheet.
        </p>
      ) : (
        <ul className="mt-5 grid gap-4 bg-white sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p, idx) => (
            <li key={p.slug} className="flex flex-col border border-[#e5e5e5] bg-white">
              <Link href={detailHref(p.slug)} className="relative aspect-[5/4] w-full overflow-hidden bg-white">
                <Image
                  src={p.img}
                  alt={p.name}
                  fill
                  priority={idx === 0}
                  loading={idx === 0 ? 'eager' : undefined}
                  fetchPriority={idx === 0 ? 'high' : undefined}
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col gap-2 border-t border-[#e5e5e5] bg-white p-4">
                <p className="tabular text-xs text-fluid">{p.capacity}</p>
                <Link href={detailHref(p.slug)} className="text-sm font-bold leading-snug text-ink hover:text-brand">
                  {p.name}
                </Link>
                <p className="text-xs leading-relaxed text-muted-foreground">{p.fit}</p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <Link href={detailHref(p.slug)} className="text-xs font-semibold text-fluid hover:underline">
                    Specifications
                  </Link>
                  <Link href={quoteHref(p.slug)} className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline">
                    Quote <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <h2 className="mt-20 text-2xl font-bold tracking-tight text-ink">Parametric comparison matrix</h2>
      <div className="mt-6 overflow-x-auto border border-[#e5e5e5] bg-white">
        <table className="w-full min-w-[760px] border-collapse bg-white text-left text-sm">
          <thead>
            <tr className="border-b border-[#e5e5e5] text-xs uppercase tracking-[0.12em] text-muted-foreground">
              <th className="p-4 font-medium">Model</th>
              <th className="p-4 font-medium">Capacity</th>
              <th className="p-4 font-medium">Scale / Weight</th>
              <th className="p-4 font-medium">Typical stream fit</th>
              <th className="p-4 font-medium">Wetted alloys</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.slug} className="border-b border-[#e5e5e5] align-top last:border-0">
                <th scope="row" className="p-4 font-semibold text-ink">
                  <Link href={detailHref(p.slug)} className="hover:text-brand">
                    {p.name}
                  </Link>
                </th>
                <td className="tabular p-4 text-ink">{p.capacity}</td>
                <td className="tabular p-4 text-ink">{p.weightSpec}</td>
                <td className="p-4 text-muted-foreground">{p.fit}</td>
                <td className="tabular p-4 text-xs text-muted-foreground">{p.alloys.join(' / ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function ProductsCatalogClient({
  categories,
  products,
}: {
  categories: CategoryItem[]
  products: ProductItem[]
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-24 text-muted-foreground">Loading products...</div>}>
      <Catalog categories={categories} products={products} />
    </Suspense>
  )
}
