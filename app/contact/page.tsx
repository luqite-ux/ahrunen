'use client'

import { Suspense, useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowRight, RefreshCw } from 'lucide-react'
import { BRAND, PRODUCTS } from '@/lib/catalog-data'

const field =
  'mt-1.5 w-full rounded-md border border-[#e5e5e5] bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted-foreground focus:border-brand focus:ring-1 focus:ring-brand'

function Captcha({ onCode }: { onCode: (c: string) => void }) {
  const [code, setCode] = useState('')
  const gen = useCallback(() => {
    const c = String(Math.floor(1000 + Math.random() * 9000))
    setCode(c)
    onCode(c)
  }, [onCode])
  useEffect(() => {
    gen()
  }, [gen])
  return (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 120 44" className="h-11 w-28 border border-[#e5e5e5] bg-white" role="img" aria-label="Verification code image">
        <path d="M0 14 Q30 4 60 18 T120 12" stroke="#006bb7" strokeWidth="1" fill="none" />
        <path d="M0 34 Q40 44 70 28 T120 36" stroke="#009542" strokeWidth="1" fill="none" />
        {code.split('').map((d, i) => (
          <text
            key={i}
            x={14 + i * 26}
            y={30 + (i % 2 ? -3 : 3)}
            fontSize="22"
            fontWeight="700"
            fill="#0f172a"
            fontFamily="monospace"
            transform={`rotate(${i % 2 ? -8 : 8} ${14 + i * 26} 24)`}
          >
            {d}
          </text>
        ))}
      </svg>
      <button
        type="button"
        onClick={gen}
        aria-label="Refresh verification code"
        className="flex size-9 items-center justify-center rounded-full border border-[#e5e5e5] text-ink hover:text-brand"
      >
        <RefreshCw className="size-4" />
      </button>
    </div>
  )
}

function InquiryForm() {
  const params = useSearchParams()
  const preset = PRODUCTS.find((s) => s.slug === params.get('product'))?.name ?? ''
  const presetAlloy = params.get('alloy') ?? ''
  const [code, setCode] = useState('')
  const [entered, setEntered] = useState('')
  const [status, setStatus] = useState<'idle' | 'bad' | 'ok'>('idle')

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setStatus(entered === code ? 'ok' : 'bad')
      }}
      className="grid gap-4 border border-[#e5e5e5] bg-white p-5 sm:grid-cols-2 sm:p-8"
    >
      <label className="text-sm font-medium text-ink">
        Name *
        <input required name="name" autoComplete="name" className={field} />
      </label>
      <label className="text-sm font-medium text-ink">
        Business Email *
        <input required type="email" name="email" autoComplete="email" className={field} />
      </label>
      <label className="text-sm font-medium text-ink sm:col-span-2">
        Product Series *
        <select required name="series" defaultValue={preset} key={preset} className={field}>
          <option value="" disabled>
            Select a product series
          </option>
          {PRODUCTS.map((s) => (
            <option key={s.slug}>{s.name}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-medium text-ink sm:col-span-2">
        Message *
        <textarea required name="message" rows={5} className={field} placeholder="Describe your wastewater stream and operating capacity" />
      </label>
      <label className="text-sm font-medium text-ink">
        Capacity (kg/h)
        <input name="capacity" inputMode="numeric" className={`${field} tabular`} />
      </label>
      <label className="text-sm font-medium text-ink">
        Alloy
        <input name="alloy" defaultValue={presetAlloy} key={presetAlloy} className={field} />
      </label>
      <label className="text-sm font-medium text-ink sm:col-span-2">
        Feed Composition
        <input name="feed" className={field} />
      </label>
      <label className="text-sm font-medium text-ink">
        Company
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="text-sm font-medium text-ink">
        Phone
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <Captcha onCode={setCode} />
        <input
          value={entered}
          onChange={(e) => setEntered(e.target.value)}
          required
          inputMode="numeric"
          maxLength={4}
          aria-label="Enter the 4-digit code"
          placeholder="4-digit code"
          className={`${field} tabular mt-0 w-36`}
        />
      </div>
      {status === 'bad' && (
        <p role="alert" className="text-sm text-destructive sm:col-span-2">
          The code does not match. Please try again.
        </p>
      )}
      {status === 'ok' && (
        <p role="status" className="text-sm text-brand sm:col-span-2">
          Thank you. Validation passed; for immediate engineering support please call {BRAND.mobilePhone}.
        </p>
      )}
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-hover sm:col-span-2"
      >
        Send Inquiry <ArrowRight className="size-4" aria-hidden />
      </button>
    </form>
  )
}

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-7xl bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">Contact</p>
      <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Talk to our engineering team
      </h1>
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <Suspense fallback={<div className="h-96 border border-[#e5e5e5] bg-white" />}>
          <InquiryForm />
        </Suspense>
        <aside className="space-y-8 text-sm">
          <div>
            <h2 className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Phone</h2>
            <p className="tabular mt-2 text-base text-ink">{BRAND.mobilePhone}</p>
            <p className="tabular text-base text-ink">{BRAND.landlinePhone}</p>
          </div>
          <div>
            <h2 className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Address</h2>
            <p className="mt-2 leading-relaxed text-ink">{BRAND.address}</p>
          </div>
          <div>
            <h2 className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Email</h2>
            <p className="mt-2 text-muted-foreground">{BRAND.emailPendingNote}</p>
          </div>
          <div>
            <h2 className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Legacy portal</h2>
            <p className="mt-2 text-ink">{BRAND.legacySite}</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
