'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import type { CertItem, CncMachineItem, QcStageItem } from '@/lib/cms-types'

function Lightbox({ cert, onClose }: { cert: CertItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div role="dialog" aria-modal="true" aria-label={cert.title} className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/70 p-4" onClick={onClose}>
      <div className="relative flex max-h-[92vh] w-full max-w-3xl flex-col bg-white" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-ink hover:text-brand">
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

export default function QualityPageClient({
  certificates,
  qcStages,
  cncMachinery,
  workshopImage,
}: {
  certificates: CertItem[]
  qcStages: QcStageItem[]
  cncMachinery: CncMachineItem[]
  workshopImage: string
}) {
  const [open, setOpen] = useState<CertItem | null>(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <div className="mx-auto w-full max-w-7xl bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">Quality</p>
      <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Certificates, intellectual property and witnessed FAT
      </h1>

      <section id="certificates" className="mt-14" aria-labelledby="cert-h">
        <h2 id="cert-h" className="text-2xl font-bold tracking-tight text-ink">15 individual certificates &amp; IP records</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 bg-white sm:grid-cols-3 lg:grid-cols-5">
          {certificates.map((c, idx) => (
            <li key={c.id} className="border border-[#e5e5e5] bg-white">
              <button
                type="button"
                onClick={() => setOpen(c)}
                aria-label={`Open ${c.title} ${c.ref}`}
                className="flex h-full w-full flex-col bg-white text-left transition-colors hover:text-brand"
              >
                <div className="relative flex aspect-[3/4] w-full items-center justify-center bg-white">
                  <Image
                    src={c.img}
                    alt={`${c.title} ${c.ref}`}
                    fill
                    priority={idx === 0}
                    loading={idx === 0 ? 'eager' : undefined}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    sizes="(min-width:1024px) 20vw, 50vw"
                    className="object-contain p-3"
                  />
                </div>
                <div className="border-t border-[#e5e5e5] bg-white p-3">
                  <p className="tabular text-[10px] uppercase tracking-[0.14em] text-fluid">{c.kind}</p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-ink">{c.title}</p>
                  <p className="tabular mt-1 break-all text-[11px] text-muted-foreground">{c.ref}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 border-t border-[#e5e5e5] pt-16" aria-labelledby="fat-h">
        <h2 id="fat-h" className="text-2xl font-bold tracking-tight text-ink">Quality &amp; witnessed FAT workflow</h2>
        <ol className="mt-8 grid gap-px border border-[#e5e5e5] bg-[#e5e5e5] md:grid-cols-4">
          {qcStages.map((s) => (
            <li key={s.step} className="bg-white p-6">
              <p className="tabular text-xs text-fluid">Stage {s.step}</p>
              <p className="mt-2 font-bold text-ink">{s.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">Order-specific post-delivery technical engineering support is arranged with each project contract.</p>
      </section>

      <section className="mt-20 grid items-start gap-10 border-t border-[#e5e5e5] pt-16 lg:grid-cols-2" aria-labelledby="cnc-h">
        <div>
          <h2 id="cnc-h" className="text-2xl font-bold tracking-tight text-ink">CNC workshop capabilities</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            A 2,501.7 m² manufacturing workshop on a 4,500 m² industrial base, producing ~20 engineered systems annually within 60-80 days.
          </p>
          <ul className="mt-6 divide-y divide-[#e5e5e5] border-y border-[#e5e5e5]">
            {cncMachinery.map((m) => (
              <li key={m.model} className="flex items-center justify-between gap-4 py-3 text-sm">
                <span className="tabular font-semibold text-ink">{m.model}</span>
                <span className="text-right text-muted-foreground">{m.function}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[4/3] w-full border border-[#e5e5e5] bg-white">
          <Image
            src={workshopImage || '/images/company/workshop.png'}
            alt="Technicians working on stainless steel shells in the workshop"
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      {open && <Lightbox cert={open} onClose={close} />}
    </div>
  )
}
