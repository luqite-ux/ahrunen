import type { Metadata } from 'next'
import ProductsCatalogClient from '@/components/ProductsCatalogClient'
import { getCategories, getProducts, publicOriginFromHost } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const origin = publicOriginFromHost()
  return {
    title: 'Products',
    description:
      'Compare Runen Environment MVR evaporators, multi-effect evaporators, TVR thermal vapor recompression units and extraction-concentration skids.',
    alternates: { canonical: `${origin}/products` },
  }
}

export default async function ProductsPage() {
  const [categories, products] = await Promise.all([getCategories('en'), getProducts('en')])
  return <ProductsCatalogClient categories={categories} products={products} />
}
