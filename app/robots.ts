import type { MetadataRoute } from 'next'
import { getSiteBundle } from '@/lib/cms'

export const revalidate = 60

export default async function robots(): Promise<MetadataRoute.Robots> {
  const bundle = await getSiteBundle('en')
  const base = `https://${bundle.domain.replace(/^https?:\/\//i, '').replace(/\/+$/, '')}`

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/service-expired', '/thank-you'],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  }
}
