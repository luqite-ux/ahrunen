import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getArticleBySlug, getSiteBundle, publicOriginFromHost } from '@/lib/cms'
import { buildArticleSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { adapterConfig } from '@/lib/site-content/site-content'
import { loadEntryRedirect } from '@/lib/site-content/transport'

export const dynamic = 'force-dynamic'

function sanitizeArticleHtml(raw: string): string {
  return raw
    .replace(/<(script|style|iframe|object|embed)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s(href|src)\s*=\s*(['"])\s*javascript:[\s\S]*?\2/gi, '')
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug, 'en')
  if (!article) return { title: 'Article Not Found' }
  const origin = publicOriginFromHost()
  const title = article.seoTitle || article.title
  const description = article.seoDescription || article.excerpt
  return {
    title,
    description,
    alternates: { canonical: `${origin}/news/${article.slug}` },
    openGraph: {
      type: 'article',
      title,
      description,
      url: `${origin}/news/${article.slug}`,
      images: article.featuredImage ? [{ url: article.featuredImage, alt: article.title }] : undefined,
    },
  }
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [bundle, article] = await Promise.all([getSiteBundle('en'), getArticleBySlug(slug, 'en')])

  if (!article) {
    let targetSlug: string | null = null
    try {
      targetSlug = await loadEntryRedirect(adapterConfig(), 'article', slug)
    } catch {
      targetSlug = null
    }
    if (targetSlug && targetSlug !== slug) {
      permanentRedirect(`/news/${encodeURIComponent(targetSlug)}`)
    }
    notFound()
  }

  const origin = publicOriginFromHost()
  const articleSchema = buildArticleSchema({
    headline: article.title,
    description: article.excerpt || bundle.siteDescription,
    url: `${origin}/news/${article.slug}`,
    image: article.featuredImage || undefined,
    datePublished: article.publishedAt || undefined,
    dateModified: article.updatedAt || article.publishedAt || undefined,
    authorName: bundle.legalName,
    publisherName: bundle.legalName,
    publisherLogo: bundle.logoUrl || `${origin}/logo.png`,
  })

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${origin}/` },
    { name: 'News', url: `${origin}/news` },
    { name: article.title, url: `${origin}/news/${article.slug}` },
  ])

  const hasHtml = /<[a-z][\s\S]*>/i.test(article.content)

  return (
    <article className="mx-auto w-full max-w-4xl bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }} />

      <Link href="/news" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-fluid hover:underline">
        <ArrowLeft className="size-3.5" aria-hidden /> All News
      </Link>

      {article.publishedAt && <p className="tabular mt-6 text-xs text-muted-foreground">{article.publishedAt.slice(0, 10)}</p>}
      <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">{article.title}</h1>
      {article.excerpt && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{article.excerpt}</p>}

      {article.featuredImage && (
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden border border-[#e5e5e5] bg-white">
          <Image src={article.featuredImage} alt={article.title} fill priority sizes="(min-width:1024px) 896px, 100vw" className="object-cover" />
        </div>
      )}

      <div className="mt-10 space-y-5 text-base leading-relaxed text-ink">
        {hasHtml ? (
          <div
            className="space-y-4 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-fluid [&_a]:underline"
            dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(article.content) }}
          />
        ) : (
          article.content
            .split(/\n{2,}/)
            .map((p) => p.trim())
            .filter(Boolean)
            .map((para, idx) => <p key={idx}>{para}</p>)
        )}
      </div>

      <div className="mt-14 border-t border-[#e5e5e5] pt-8">
        <Link href="/contact" className="inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-hover">
          Contact Engineering Desk
        </Link>
      </div>
    </article>
  )
}
