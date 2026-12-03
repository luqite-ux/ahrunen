import type { MetadataRoute } from 'next'
import { getArticles, getProducts, getSiteBundle } from '@/lib/cms'

export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [bundle, products, articles] = await Promise.all([
    getSiteBundle('en'),
    getProducts('en'),
    getArticles('en'),
  ])

  const base = `https://${bundle.domain.replace(/^https?:\/\//i, '').replace(/\/+$/, '')}`
  const now = new Date()

  const staticRoutes = ['/', '/products', '/cases', '/applications', '/quality', '/about', '/news', '/contact']
  const entries: MetadataRoute.Sitemap = staticRoutes.map((rt) => ({
    url: `${base}${rt === '/' ? '/' : rt}`,
    lastModified: now,
    changeFrequency: rt === '/' ? 'weekly' : 'monthly',
    priority: rt === '/' ? 1.0 : 0.8,
  }))

  for (const p of products) {
    entries.push({
      url: `${base}/products/${p.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    })
  }

  for (const a of articles) {
    entries.push({
      url: `${base}/news/${a.slug}`,
      lastModified: a.updatedAt ? new Date(a.updatedAt) : a.publishedAt ? new Date(a.publishedAt) : now,
      changeFrequency: 'monthly',
      priority: 0.65,
    })
  }

  return entries
}
