import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'News',
  description: 'Company announcements and technical notes from Runen Environment.',
}

interface Article { slug: string; title: string; date: string; summary: string }
const ARTICLES: Article[] = []

export default function NewsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">News</p>
      <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">News</h1>

      {ARTICLES.length === 0 ? (
        <div className="mt-12 flex flex-col items-center border border-[#e5e5e5] bg-white px-6 py-20 text-center">
          <p className="text-xl font-bold text-ink">No articles published yet</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">Announcements and technical notes will appear here once published. For project questions, contact our engineering team directly.</p>
          <Link href="/contact" className="mt-6 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-hover">Contact Engineering</Link>
        </div>
      ) : (
        <ul className="mt-12 divide-y divide-[#e5e5e5] border-y border-[#e5e5e5]">
          {ARTICLES.map((a) => (
            <li key={a.slug} className="py-6">
              <Link href={`/news/${a.slug}`} className="group block">
                <p className="tabular text-xs text-muted-foreground">{a.date}</p>
                <p className="mt-1 text-lg font-bold text-ink group-hover:text-brand">{a.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{a.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
