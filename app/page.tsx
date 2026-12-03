'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Pause, Play, RefreshCw, RotateCcw, X } from 'lucide-react'
import type { Metallurgy } from '@/components/MvrProcess3D'
import {
  BRAND,
  CASE_STUDIES,
  CERTS,
  CLIENTS,
  CNC_MACHINERY,
  FAQ_GROUPS,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  QC_STAGES,
  RND_PARTNERS,
  SECTORS,
  type CertItem,
} from '@/lib/catalog-data'

const MvrProcess3D = dynamic(() => import('@/components/MvrProcess3D'), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-white" aria-hidden />,
})

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('is-visible')
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ ['--reveal-delay' as string]: `${delay}ms` }}>
      {children}
    </div>
  )
}

function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{lead}</p>}
    </div>
  )
}

const wrap = 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'

const SLIDES = [
  {
    id: 'banner-1',
    src: '/images/banners/banner-1.jpg',
    alt: 'Runen Environment modern glass and steel industrial manufacturing facility',
    title: 'Industrial Evaporator & ZLD Systems Manufacturer',
    cta: 'Explore Evaporator Systems',
    href: '/products',
    side: 'left' as const,
  },
  {
    id: 'banner-2',
    src: '/images/banners/banner-2.jpg',
    alt: 'Stainless steel evaporation tank and welder inside fabrication bay',
    title: 'Titanium, Duplex 2205 & 316L Custom Fabrication',
    cta: 'Launch 3D Configurator',
    href: '#interactive-3d-simulator',
    side: 'right' as const,
  },
  {
    id: 'banner-3',
    src: '/images/banners/banner-3.jpg',
    alt: 'Multi-effect stainless steel evaporator and crystallizer towers',
    title: 'Proven High-Salt Wastewater & Salt Recovery Plants',
    cta: 'View Engineering Cases',
    href: '/cases',
    side: 'left' as const,
  },
]

const CAPACITIES = [150, 500, 1500, 3500, 5000, 10000]
const METALS: Metallurgy[] = ['TA2 Titanium', 'Duplex 2205', '316L', '304']
const METAL_NOTES: Record<Metallurgy, string> = {
  'TA2 Titanium': 'Selected for chloride-rich, aggressive brines. Final metallurgy confirmed during feed review.',
  'Duplex 2205': 'Selected for moderate-chloride sulfate and mixed-salt streams. Final grade confirmed in feed review.',
  '316L': 'Selected for low-chloride neutral and mildly corrosive streams. Final grade confirmed in feed review.',
  '304': 'Selected for non-corrosive, low-chloride utilities. Final grade confirmed in feed review.',
}

function modelForSim(cap: number) {
  if (cap <= 500) return 'Compact Single-Effect / Concentration Skid'
  if (cap <= 1500) return 'ANRE-MVR1.5T Compact MVR Skid'
  if (cap <= 3500) return 'ANRE-MVR3.5T Twin-Tower MVR Evaporator'
  if (cap <= 5000) return 'Double-Effect Evaporator'
  return 'Triple-Effect Evaporator'
}

const STEPS = [
  'Feed Preheating',
  'MVR / Multi-Effect Vaporization',
  'Forced-Circulation Crystallization',
  'Centrifugal Salt & Condensate Recovery',
]

function Hero() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const next = useCallback(() => setI((v) => (v + 1) % SLIDES.length), [])
  const prev = () => setI((v) => (v - 1 + SLIDES.length) % SLIDES.length)

  useEffect(() => {
    if (paused) return
    const t = setInterval(next, 7000)
    return () => clearInterval(t)
  }, [paused, next])

  const s = SLIDES[i]
  const isHash = s.href.startsWith('#')
  const ctaClass =
    'inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink shadow-sm transition-colors hover:bg-[#e5e5e5]'
  const mobileCta =
    'inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-hover'

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured capabilities"
      className="relative border-b border-[#e5e5e5] bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <article key={s.id} className="slide-in relative flex flex-col md:block md:h-[min(78vh,680px)] md:min-h-[520px]">
        <Image
          src={s.src}
          alt={s.alt}
          width={2576}
          height={1073}
          priority={i === 0}
          sizes="100vw"
          className={`h-auto w-full md:absolute md:inset-0 md:h-full md:object-cover ${
            s.side === 'right' ? 'md:object-left' : 'md:object-right'
          }`}
        />

        <div className="bg-white px-4 py-8 md:hidden">
          <p className="tabular mb-2 text-xs uppercase tracking-[0.2em] text-fluid">{BRAND.legalEn}</p>
          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-ink">{s.title}</h1>
          <div className="mt-6">
            {isHash ? (
              <a href={s.href} className={mobileCta}>
                {s.cta} <ArrowRight className="size-4" aria-hidden />
              </a>
            ) : (
              <Link href={s.href} className={mobileCta}>
                {s.cta} <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 hidden items-center md:flex">
          <div className={`${wrap} flex`}>
            <div className={`pointer-events-auto w-fit max-w-[440px] lg:max-w-[460px] ${s.side === 'right' ? 'ml-auto text-left' : 'text-left'}`}>
              <p className="tabular mb-4 text-xs font-medium uppercase tracking-[0.22em] text-white/95 [text-shadow:0_2px_14px_rgba(10,46,42,0.78)]">
                Anhui Runen Environmental Technology
              </p>
              <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white [text-shadow:0_2px_20px_rgba(10,46,42,0.72)] lg:text-[2.75rem]">
                {s.title}
              </h1>
              <div className="mt-8">
                {isHash ? (
                  <a href={s.href} className={ctaClass}>
                    {s.cta} <ArrowRight className="size-4" aria-hidden />
                  </a>
                ) : (
                  <Link href={s.href} className={ctaClass}>
                    {s.cta} <ArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>

      <div className="flex items-center justify-between border-t border-[#e5e5e5] bg-white px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
          {SLIDES.map((sl, idx) => (
            <button
              key={sl.id}
              type="button"
              role="tab"
              aria-selected={idx === i}
              aria-label={`Show slide ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-10 bg-brand' : 'w-5 bg-[#e5e5e5] hover:bg-[#c8c8c8]'}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume autoplay' : 'Pause autoplay'}
            className="flex size-9 items-center justify-center rounded-full border border-[#e5e5e5] text-ink hover:border-brand hover:text-brand"
          >
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </button>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex size-9 items-center justify-center rounded-full border border-[#e5e5e5] text-ink hover:border-brand hover:text-brand"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex size-9 items-center justify-center rounded-full border border-[#e5e5e5] text-ink hover:border-brand hover:text-brand"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

function Simulator({
  capacity,
  setCapacity,
  metal,
  setMetal,
}: {
  capacity: number
  setCapacity: (n: number) => void
  metal: Metallurgy
  setMetal: (m: Metallurgy) => void
}) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 3400)
    return () => clearInterval(t)
  }, [playing])

  const jumpToRfq = () => document.getElementById('rfq-contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="interactive-3d-simulator" className="bg-white py-20 sm:py-24">
      <div className={wrap}>
        <Reveal>
          <SectionHead
            eyebrow="Interactive process simulator"
            title="MVR & multi-effect evaporation-crystallization, configured live"
            lead="Choose a target evaporation capacity and wetted metallurgy. The plant model, recommended series and corrosion readout update instantly."
          />
        </Reveal>

        <Reveal className="mt-10" delay={80}>
          <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
            <div className="flex flex-col">
              <div className="scene-mask h-[340px] w-full bg-white sm:h-[460px] lg:h-[520px]">
                <MvrProcess3D capacity={capacity} metallurgy={metal} step={step} />
              </div>

              <ol className="mt-2 grid grid-cols-2 gap-px border border-[#e5e5e5] bg-[#e5e5e5] lg:grid-cols-4" aria-label="Process steps">
                {STEPS.map((label, idx) => (
                  <li key={label} className="bg-white">
                    <button
                      type="button"
                      onClick={() => {
                        setStep(idx)
                        setPlaying(false)
                      }}
                      aria-current={idx === step ? 'step' : undefined}
                      className={`relative flex h-full w-full flex-col gap-1 px-3 py-3 text-left transition-colors ${
                        idx === step ? 'text-ink' : 'text-muted-foreground hover:text-ink'
                      }`}
                    >
                      <span className={`tabular text-xs font-semibold ${idx === step ? 'text-fluid' : ''}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xs font-semibold leading-snug">{label}</span>
                      <span className={`absolute inset-x-0 bottom-0 h-0.5 ${idx === step ? 'bg-brand' : 'bg-transparent'}`} />
                    </button>
                  </li>
                ))}
              </ol>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setStep(0)
                    setPlaying(true)
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e5e5e5] px-4 py-2 text-xs font-semibold text-ink hover:border-brand hover:text-brand"
                >
                  <RotateCcw className="size-3.5" aria-hidden /> Replay
                </button>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e5e5e5] px-4 py-2 text-xs font-semibold text-ink hover:border-brand hover:text-brand"
                >
                  {playing ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}{' '}
                  {playing ? 'Pause' : 'Auto-cycle'}
                </button>
                <ul className="ml-auto hidden items-center gap-4 text-xs text-muted-foreground sm:flex" aria-label="Flow legend">
                  <li className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#0f172a]" /> Feed
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#006bb7]" /> Vapor
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#009542]" /> Concentrate
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#5b6b7a]" /> Condensate
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-8 border-t border-[#e5e5e5] pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <fieldset>
                <legend className="text-sm font-semibold text-ink">Target Evaporation Capacity</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CAPACITIES.map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setCapacity(c)}
                      aria-pressed={capacity === c}
                      className={`tabular rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                        capacity === c ? 'border-brand bg-brand text-white' : 'border-[#e5e5e5] text-ink hover:border-brand hover:text-brand'
                      }`}
                    >
                      {c.toLocaleString('en-US')}
                    </button>
                  ))}
                </div>
                <p className="tabular mt-2 text-xs text-muted-foreground">kg/h evaporation rate</p>
              </fieldset>

              <fieldset>
                <legend className="text-sm font-semibold text-ink">Wetted Metallurgy &amp; Process</legend>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {METALS.map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setMetal(m)}
                      aria-pressed={metal === m}
                      className={`rounded-md border px-3 py-2 text-sm transition-colors ${
                        metal === m ? 'border-brand text-brand ring-1 ring-brand' : 'border-[#e5e5e5] text-ink hover:border-brand'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{METAL_NOTES[metal]}</p>
              </fieldset>

              <div className="border border-[#e5e5e5] bg-white p-4" aria-live="polite" data-testid="recommended-series">
                <p className="tabular text-xs uppercase tracking-[0.18em] text-fluid">Recommended series</p>
                <p className="mt-1 text-lg font-bold text-ink">{modelForSim(capacity)}</p>
                <p className="tabular mt-1 text-sm text-muted-foreground">
                  {capacity.toLocaleString('en-US')} kg/h &middot; {metal}
                </p>
              </div>

              <button
                type="button"
                onClick={jumpToRfq}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Request Quote for This Configuration <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Lightbox({ cert, onClose }: { cert: CertItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/70 p-4"
      onClick={onClose}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-3xl flex-col bg-white" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-ink hover:text-brand"
        >
          <X className="size-4" />
        </button>
        <div className="flex min-h-[40vh] flex-1 items-center justify-center overflow-auto bg-white p-6">
          <Image src={cert.img} alt={`${cert.title} ${cert.ref}`} width={1200} height={1600} className="h-auto max-h-[70vh] w-auto object-contain" />
        </div>
        <div className="border-t border-[#e5e5e5] bg-white p-5">
          <p className="tabular text-xs uppercase tracking-[0.18em] text-fluid">{cert.kind}</p>
          <p className="mt-1 text-lg font-bold text-ink">{cert.title}</p>
          <p className="tabular text-sm text-muted-foreground">{cert.ref}</p>
          {cert.scope && <p className="mt-2 text-xs text-muted-foreground">{cert.scope}</p>}
        </div>
      </div>
    </div>
  )
}

function CaptchaSlot({ onCode }: { onCode: (c: string) => void }) {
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
        {code.split('').map((d, idx) => (
          <text
            key={idx}
            x={14 + idx * 26}
            y={30 + (idx % 2 ? -3 : 3)}
            fontSize="22"
            fontWeight="700"
            fill="#0f172a"
            transform={`rotate(${idx % 2 ? -8 : 8} ${14 + idx * 26} 24)`}
            fontFamily="monospace"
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

function FaqAccordionSection() {
  const [openId, setOpenId] = useState<string>('faq-models')
  return (
    <section id="faq" className="border-t border-[#e5e5e5] bg-white py-20 sm:py-24" aria-labelledby="faq-h">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[0.9fr_1.4fr]`}>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div id="faq-h">
            <SectionHead
              eyebrow="Technical FAQ"
              title="Sizing, alloys, pilot testing & FAT process"
              lead="Key commercial and engineering answers before sharing your feed water composition."
            />
          </div>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-fluid hover:underline">
            Ask an engineer <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <div className="space-y-8">
          {FAQ_GROUPS.map((group) => (
            <div key={group.id}>
              <p className="tabular mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-fluid">{group.label}</p>
              <ul className="divide-y divide-[#e5e5e5] border-y border-[#e5e5e5]">
                {group.items.map((item) => {
                  const isOpen = openId === item.id
                  return (
                    <li key={item.id} className="bg-white">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenId(isOpen ? '' : item.id)}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-ink hover:text-brand"
                      >
                        <span>{item.q}</span>
                        <ChevronDown className={`size-4 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-brand' : 'text-muted-foreground'}`} aria-hidden />
                      </button>
                      {isOpen && (
                        <div className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">
                          {item.a}
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Rfq({ capacity, metal }: { capacity: number; metal: Metallurgy }) {
  const [code, setCode] = useState('')
  const [entered, setEntered] = useState('')
  const [status, setStatus] = useState<'idle' | 'bad' | 'ok'>('idle')
  const model = modelForSim(capacity)
  const field =
    'w-full rounded-md border border-[#e5e5e5] bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted-foreground focus:border-brand focus:ring-1 focus:ring-brand'

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus(entered === code ? 'ok' : 'bad')
  }

  return (
    <section id="rfq-contact" className="border-t border-[#e5e5e5] bg-white py-20 sm:py-24">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.2fr]`}>
        <Reveal>
          <SectionHead
            eyebrow="Request for quotation"
            title="Tell us about your stream"
            lead="Share the feed composition, target evaporation capacity and wetted alloy. Our engineers respond with a matched series outline."
          />
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Phone</dt>
              <dd className="tabular mt-1 text-ink">
                {BRAND.mobilePhone} / {BRAND.landlinePhone}
              </dd>
            </div>
            <div>
              <dt className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Address</dt>
              <dd className="mt-1 max-w-md text-ink">{BRAND.address}</dd>
            </div>
            <div>
              <dt className="tabular text-xs uppercase tracking-[0.18em] text-muted-foreground">Email</dt>
              <dd className="mt-1 text-muted-foreground">{BRAND.emailPendingNote}</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={100}>
          <form onSubmit={onSubmit} className="grid gap-4 border border-[#e5e5e5] bg-white p-5 sm:grid-cols-2 sm:p-8">
            <div className="sm:col-span-2 flex flex-wrap items-center gap-2 border border-[#e5e5e5] bg-white p-3 text-xs">
              <span className="tabular uppercase tracking-[0.16em] text-fluid">Configuration</span>
              <span className="tabular text-ink">{capacity.toLocaleString('en-US')} kg/h</span>
              <span className="text-muted-foreground">/</span>
              <span className="text-ink">{metal}</span>
              <span className="text-muted-foreground">/</span>
              <span className="font-semibold text-ink">{model}</span>
            </div>
            <label className="text-sm font-medium text-ink">
              Name *
              <input required name="name" className={`${field} mt-1.5`} autoComplete="name" />
            </label>
            <label className="text-sm font-medium text-ink">
              Business Email *
              <input required type="email" name="email" className={`${field} mt-1.5`} autoComplete="email" />
            </label>
            <label className="text-sm font-medium text-ink sm:col-span-2">
              Product Series *
              <select required name="series" key={model} defaultValue={model} className={`${field} mt-1.5`}>
                {[model, ...PRODUCTS.map((p) => p.name)].filter((v, i, a) => a.indexOf(v) === i).map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium text-ink">
              Capacity (kg/h)
              <input name="capacity" key={capacity} defaultValue={capacity} inputMode="numeric" className={`${field} tabular mt-1.5`} />
            </label>
            <label className="text-sm font-medium text-ink">
              Wetted Alloy
              <input name="alloy" key={metal} defaultValue={metal} className={`${field} mt-1.5`} />
            </label>
            <label className="text-sm font-medium text-ink sm:col-span-2">
              Message *
              <textarea
                required
                name="message"
                rows={4}
                className={`${field} mt-1.5`}
                placeholder="Feed composition, salt concentration, boiling utilities"
              />
            </label>
            <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
              <CaptchaSlot onCode={setCode} />
              <input
                value={entered}
                onChange={(e) => setEntered(e.target.value)}
                inputMode="numeric"
                maxLength={4}
                aria-label="Enter the 4-digit code"
                placeholder="4-digit code"
                className={`${field} tabular w-36`}
                required
              />
            </div>
            {status === 'bad' && (
              <p role="alert" className="text-sm text-destructive sm:col-span-2">
                The code does not match. Please try again.
              </p>
            )}
            {status === 'ok' && (
              <p role="status" className="text-sm text-brand sm:col-span-2">
                Thank you. Your inquiry passed validation; for direct technical follow-up please reach {BRAND.mobilePhone}.
              </p>
            )}
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-hover sm:col-span-2"
            >
              Send Inquiry <ArrowRight className="size-4" aria-hidden />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export default function HomePage() {
  const [capacity, setCapacity] = useState(1500)
  const [metal, setMetal] = useState<Metallurgy>('316L')
  const [lightbox, setLightbox] = useState<CertItem | null>(null)
  const closeLightbox = useCallback(() => setLightbox(null), [])

  return (
    <div className="overflow-x-clip bg-white">
      <Hero />
      <Simulator capacity={capacity} setCapacity={setCapacity} metal={metal} setMetal={setMetal} />

      <section id="categories" className="border-t border-[#e5e5e5] bg-white py-16 sm:py-20" aria-labelledby="categories-h">
        <div className={wrap}>
          <Reveal>
            <div id="categories-h">
              <SectionHead eyebrow="Evaporation platforms" title="Four core technology series" />
            </div>
          </Reveal>
          <ul className="mt-8 grid gap-px border border-[#e5e5e5] bg-[#e5e5e5] sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((c, idx) => (
              <li key={c.id} className="bg-white">
                <Reveal delay={idx * 60} className="h-full">
                  <Link href={c.href} className="group flex h-full flex-col justify-between p-6 transition-colors hover:text-brand">
                    <div>
                      <p className="tabular text-xs font-medium text-fluid">{c.capacitySpan}</p>
                      <p className="mt-2 text-lg font-bold text-ink group-hover:text-brand">{c.label}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.shortNote}</p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                      Browse series <ArrowRight className="size-3.5" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="products-preview" className="border-t border-[#e5e5e5] bg-white py-20 sm:py-24" aria-labelledby="products-h">
        <div className={wrap}>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div id="products-h">
                <SectionHead eyebrow="Product range" title="Eight evaporator and crystallizer platforms" />
              </div>
              <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-fluid hover:underline">
                Compare all products <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
          <ul className="mt-10 grid gap-px border border-[#e5e5e5] bg-[#e5e5e5] sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((p, idx) => (
              <li key={p.slug} className="bg-white">
                <Reveal delay={(idx % 4) * 70} className="h-full">
                  <Link href={`/products/${p.slug}`} className="group flex h-full flex-col bg-white">
                    <div className="relative aspect-[5/4] w-full overflow-hidden bg-white">
                      <Image
                        src={p.img}
                        alt={p.name}
                        fill
                        sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-1.5 border-t border-[#e5e5e5] bg-white p-4">
                      <p className="tabular text-xs text-fluid">{p.capacity}</p>
                      <p className="text-sm font-bold leading-snug text-ink group-hover:text-brand">{p.name}</p>
                      <p className="text-xs leading-relaxed text-muted-foreground">{p.fit}</p>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="applications-preview" className="border-t border-[#e5e5e5] bg-white py-20 sm:py-24" aria-labelledby="sectors-h">
        <div className={wrap}>
          <Reveal>
            <div id="sectors-h">
              <SectionHead eyebrow="Applications" title="Engineered for demanding industrial streams" />
            </div>
          </Reveal>
          <ul className="mt-10 grid gap-px border border-[#e5e5e5] bg-[#e5e5e5] sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((s, idx) => (
              <li key={s.id} className="bg-white p-6">
                <Reveal delay={(idx % 4) * 60}>
                  <p className="tabular text-xs text-fluid">{String(idx + 1).padStart(2, '0')}</p>
                  <p className="mt-3 text-base font-semibold leading-snug text-ink">{s.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.recommendedSeries}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <Link href="/applications" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-fluid hover:underline">
            All application sectors <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section id="cases-preview" className="border-t border-[#e5e5e5] bg-white py-20 sm:py-24" aria-labelledby="clients-h">
        <div className={wrap}>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div id="clients-h">
                <SectionHead
                  eyebrow="Engineering cases & partners"
                  title="Proven across electronics, metallurgy, agrochemicals & exports"
                />
              </div>
              <Link href="/cases" className="inline-flex items-center gap-2 text-sm font-semibold text-fluid hover:underline">
                View all cases <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>

          <ul className="mt-10 grid gap-px border border-[#e5e5e5] bg-[#e5e5e5] sm:grid-cols-2 lg:grid-cols-4">
            {CASE_STUDIES.slice(0, 4).map((cs) => (
              <li key={cs.id} className="flex flex-col bg-white">
                <div className="relative aspect-[4/3] w-full bg-white">
                  <Image src={cs.img} alt={cs.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col border-t border-[#e5e5e5] p-4">
                  <p className="tabular text-[11px] font-medium text-fluid">{cs.sector}</p>
                  <p className="mt-1 text-sm font-bold text-ink">{cs.client}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{cs.system}</p>
                </div>
              </li>
            ))}
          </ul>

          <ul className="mt-8 grid grid-cols-2 gap-px border border-[#e5e5e5] bg-[#e5e5e5] sm:grid-cols-4 lg:grid-cols-5">
            {CLIENTS.slice(0, 15).map((c) => (
              <li key={c} className="flex min-h-16 items-center justify-center bg-white px-3 text-center text-sm font-semibold tracking-tight text-ink">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="manufacturing" className="border-t border-[#e5e5e5] bg-white py-20 sm:py-24" aria-labelledby="capability-h">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
          <Reveal>
            <div id="capability-h">
              <SectionHead
                eyebrow="Manufacturing"
                title="Fabricated in our own Lu'an workshop"
                lead="Rolling, welding and assembly of titanium, duplex and stainless pressure vessels run under one roof across our 2,501.7 m² workshop on a 4,500 m² industrial base."
              />
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-px border border-[#e5e5e5] bg-[#e5e5e5]">
              {[
                ['20 sets / yr', 'Annual capacity'],
                ['60-80 days', 'Typical lead time'],
                ['1 + 2', 'Automated + custom lines'],
                ['96%', "Bachelor's degree ratio"],
              ].map(([v, l]) => (
                <div key={l} className="bg-white p-5">
                  <dt className="text-xs text-muted-foreground">{l}</dt>
                  <dd className="tabular mt-1 text-xl font-bold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 grid grid-cols-2 gap-2 text-xs text-muted-foreground sm:grid-cols-3">
              {CNC_MACHINERY.map((m) => (
                <li key={m.model} className="border border-[#e5e5e5] bg-white px-3 py-2">
                  <span className="tabular font-semibold text-ink">{m.model}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative aspect-[4/3] w-full border border-[#e5e5e5] bg-white">
              <Image
                src="/images/company/workshop.png"
                alt="Technicians rolling and welding stainless steel evaporator shells in the Runen workshop"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="certificates-preview" className="border-t border-[#e5e5e5] bg-white py-20 sm:py-24" aria-labelledby="certs-h">
        <div className={wrap}>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div id="certs-h">
                <SectionHead eyebrow="Certificates & IP" title="15 registered credentials, individually documented" />
              </div>
              <Link href="/quality" className="inline-flex items-center gap-2 text-sm font-semibold text-fluid hover:underline">
                Quality &amp; certificates <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-px border border-[#e5e5e5] bg-[#e5e5e5] sm:grid-cols-3 lg:grid-cols-5">
            {CERTS.map((c) => (
              <li key={c.id} className="bg-white">
                <button
                  type="button"
                  onClick={() => setLightbox(c)}
                  className="flex h-full w-full flex-col bg-white text-left transition-colors hover:text-brand"
                  aria-label={`Open ${c.title} ${c.ref}`}
                >
                  <div className="relative flex aspect-[3/4] w-full items-center justify-center bg-white">
                    <Image src={c.img} alt={`${c.title} ${c.ref}`} fill sizes="(min-width:1024px) 20vw, 50vw" className="object-contain p-3" />
                  </div>
                  <div className="border-t border-[#e5e5e5] bg-white p-3">
                    <p className="text-xs font-semibold leading-snug text-ink">{c.title}</p>
                    <p className="tabular mt-1 break-all text-[11px] text-muted-foreground">{c.ref}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="quality-assurance" className="border-t border-[#e5e5e5] bg-white py-20 sm:py-24" aria-labelledby="qc-h">
        <div className={wrap}>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal className="order-2 lg:order-1">
              <div className="relative aspect-[4/3] w-full border border-[#e5e5e5] bg-white">
                <Image
                  src="/images/company/export-flatbed.jpg"
                  alt="Titanium evaporator vessels loaded on a flatbed truck for export delivery"
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal className="order-1 lg:order-2" delay={100}>
              <div id="qc-h">
                <SectionHead
                  eyebrow="Quality & witnessed FAT"
                  title="Four-stage workshop inspection prior to dispatch"
                  lead="Vessels and pre-wired skids are acceptance-tested at our Lu'an bay before shipping. Order-specific post-delivery technical engineering support is arranged per contract."
                />
              </div>
              <Link href="/quality" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-fluid hover:underline">
                Full FAT workflow <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Reveal>
          </div>
          <ol className="mt-12 grid gap-px border border-[#e5e5e5] bg-[#e5e5e5] md:grid-cols-4">
            {QC_STAGES.map((st) => (
              <li key={st.step} className="bg-white p-6">
                <p className="tabular text-xs font-semibold text-fluid">Stage {st.step}</p>
                <p className="mt-2 font-bold text-ink">{st.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{st.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="about-h" className="border-t border-[#e5e5e5] bg-white py-20 sm:py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <Reveal>
            <SectionHead
              eyebrow="About"
              title={BRAND.legalEn}
              lead="Established in 2018 (USCC 91340100MA2RWGTP2B), Runen Environment engineers MVR, multi-effect, TVR and extraction equipment backed by technical collaborations with regional institutes."
            />
            <ul className="mt-6 space-y-1.5 text-sm text-muted-foreground">
              {RND_PARTNERS.map((partner) => (
                <li key={partner} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-brand" /> {partner}
                </li>
              ))}
            </ul>
            <Link href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-fluid hover:underline">
              Company profile <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative aspect-[4/3] w-full border border-[#e5e5e5] bg-white">
              <Image
                src="/images/company/facility.png"
                alt="Runen Environment facility, Building 13, Lu'an"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <FaqAccordionSection />

      <section id="news-preview" className="border-t border-[#e5e5e5] bg-white py-20 sm:py-24" aria-labelledby="news-h">
        <div className={wrap}>
          <Reveal>
            <div id="news-h">
              <SectionHead eyebrow="News" title="Company updates & technical releases" lead="Engineering project releases and technical publications will appear here." />
            </div>
            <Link href="/news" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-fluid hover:underline">
              Go to News <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <Rfq capacity={capacity} metal={metal} />

      {lightbox && <Lightbox cert={lightbox} onClose={closeLightbox} />}
    </div>
  )
}
