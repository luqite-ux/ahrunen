import type { Metadata } from 'next'
import HomePageClient from '@/components/HomePageClient'
import { getArticles, getCategories, getProducts, getSiteBundle, publicOriginFromHost } from '@/lib/cms'
import { buildFaqPageSchema, buildOrganizationAndWebsiteSchema, serializeJsonLd } from '@/lib/seo-schema'
import { siteContentMetadata } from '@/lib/site-content/site-content'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const [bundle, scMeta] = await Promise.all([getSiteBundle('en'), siteContentMetadata('/', 'en')])
  const origin = publicOriginFromHost()
  return {
    title: scMeta.title || bundle.seoTitle || undefined,
    description: scMeta.description || bundle.seoDescription || undefined,
    alternates: { canonical: `${origin}/` },
    ...(scMeta.robots ? { robots: scMeta.robots } : {}),
  }
}

export default async function HomePage() {
  const [bundle, categories, products, articles] = await Promise.all([
    getSiteBundle('en'),
    getCategories('en'),
    getProducts('en'),
    getArticles('en'),
  ])

  const origin = publicOriginFromHost()
  const orgSchema = buildOrganizationAndWebsiteSchema({
    siteUrl: origin,
    legalName: bundle.legalName,
    brandName: `${bundle.shortBrand} (${bundle.abbr})`,
    logoUrl: bundle.logoUrl || `${origin}/logo.png`,
    email: bundle.email || undefined,
    telephone: bundle.mobilePhone || undefined,
    address: {
      streetAddress: bundle.address,
      addressLocality: "Lu'an",
      addressRegion: 'Anhui',
      addressCountry: 'CN',
    },
  })

  const faqItems = bundle.faqGroups.flatMap((g) => g.items.map((item) => ({ question: item.q, answer: item.a })))
  const faqSchema = faqItems.length ? buildFaqPageSchema(faqItems) : null

  return (
    <div data-hq-content-version={bundle.contentVersion || undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />}
      <HomePageClient
        bundle={{
          legalName: bundle.legalName,
          shortBrand: bundle.shortBrand,
          abbr: bundle.abbr,
          address: bundle.address,
          mobilePhone: bundle.mobilePhone,
          landlinePhone: bundle.landlinePhone,
          email: bundle.email,
          slides: bundle.slides,
          heroStyles: bundle.heroStyles,
          simulatorIntro: bundle.simulatorIntro,
          aboutIntro: bundle.aboutIntro,
          cases: bundle.cases,
          certificates: bundle.certificates,
          clients: bundle.clients,
          sectors: bundle.sectors,
          cncMachinery: bundle.cncMachinery,
          rndPartners: bundle.rndPartners,
          qcStages: bundle.qcStages,
          faqGroups: bundle.faqGroups,
          facilityImage: bundle.facilityImage,
          workshopImage: bundle.workshopImage,
          exportFlatbedImage: bundle.exportFlatbedImage,
        }}
        categories={categories}
        products={products}
        articles={articles}
      />
    </div>
  )
}
