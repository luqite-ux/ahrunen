import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getArticles, publicOriginFromHost } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const origin = publicOriginFromHost()
  return {
    title: 'News',
    description: 'Company announcements and technical notes from Runen Environment.',
    alternates: { canonical: `${origin}/news` },
  }
}

export default async function NewsPage() {
  const articles = await getArticles('en')

  return (
    <div className="mx-auto w-full max-w-7xl bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">News</p>
      <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">News</h1>

      {articles.length === 0 ? (
        <div className="mt-12 flex flex-col items-center border border-[#e5e5e5] bg-white px-6 py-20 text-center">
          <p className="text-xl font-bold text-ink">No articles published yet</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Announcements and technical notes will appear here once published. For project questions, contact our engineering team directly.
          </p>
          <Link href="/contact" className="mt-6 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-hover">
            Contact Engineering
          </Link>
        </div>
      ) : (
        <ul className="mt-12 grid gap-px border border-[#e5e5e5] bg-[#e5e5e5] md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <li key={a.id} className="h-full bg-white">
              <Link href={`/news/${a.slug}`} className="group flex h-full flex-col bg-white">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#e5e5e5] bg-white">
                  {a.featuredImage ? (
                    <Image
                      src={a.featuredImage}
                      alt={a.title}
                      fill
                      sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-white p-6 text-center">
                      <span className="tabular text-xs uppercase tracking-[0.2em] text-muted-foreground">Technical Release</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  {a.publishedAt && <p className="tabular text-xs text-muted-foreground">{a.publishedAt.slice(0, 10)}</p>}
                  <h2 className="mt-2 line-clamp-2 text-lg font-bold text-ink group-hover:text-brand">{a.title}</h2>
                  {a.excerpt && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{a.excerpt}</p>}
                  <span className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-semibold text-fluid">
                    Read article <ArrowRight className="size-3.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
