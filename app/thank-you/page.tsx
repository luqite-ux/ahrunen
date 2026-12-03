import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Inquiry Received',
  description: 'Thank you for submitting your evaporator process specification to Runen Environment.',
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start bg-white px-4 py-24 sm:px-6 lg:px-8">
      <CheckCircle2 className="size-10 text-brand" aria-hidden />
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Technical inquiry received</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Your wastewater flowrate, alloy requirements, and contact details have been recorded for review by our process engineering team in Lu&apos;an, Anhui.
      </p>
      <p className="mt-3 text-sm text-muted-foreground">
        For urgent scheduling inquiries, reach us directly at <span className="tabular font-semibold text-ink">+86-13605605677</span> or <span className="tabular font-semibold text-ink">+86-564-3269505</span>.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/products" className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover">
          Explore Evaporator Models
        </Link>
        <Link href="/" className="rounded-full border border-[#e5e5e5] bg-white px-6 py-2.5 text-sm font-semibold text-ink hover:border-brand hover:text-brand">
          Return Home
        </Link>
      </div>
    </div>
  )
}
