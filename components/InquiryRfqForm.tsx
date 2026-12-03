'use client'

import { useCallback, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { InquiryCaptchaField } from '@/components/inquiry-captcha-field'
import { submitStandardRfq } from '@/lib/rfq-submit'

const field =
  'mt-1.5 w-full rounded-md border border-[#e5e5e5] bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted-foreground focus:border-brand focus:ring-1 focus:ring-brand'

export default function InquiryRfqForm({
  formId = 'rfq',
  seriesNames,
  presetSeries = '',
  presetCapacity = '',
  presetAlloy = '',
  showConfigSummary = false,
  compact = false,
  mobilePhone = '+86-13605605677',
}: {
  formId?: string
  seriesNames: string[]
  presetSeries?: string
  presetCapacity?: string
  presetAlloy?: string
  showConfigSummary?: boolean
  compact?: boolean
  mobilePhone?: string
}) {
  const [scope, setScope] = useState('')
  const [token, setToken] = useState('')
  const [answer, setAnswer] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [success, setSuccess] = useState(false)

  const handleTokenChange = useCallback((t: string) => setToken(t), [])
  const handleScopeChange = useCallback((s: string) => setScope(s), [])

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccess(false)
    setSubmitting(true)

    const fd = new FormData(e.currentTarget)
    try {
      await submitStandardRfq({
        formId,
        locale: 'en',
        captchaScope: String(fd.get('captchaScope') || scope),
        captchaToken: String(fd.get('captchaToken') || token),
        captchaAnswer: String(fd.get('captchaAnswer') || answer),
        contact: {
          name: String(fd.get('name') || ''),
          email: String(fd.get('email') || ''),
          company: String(fd.get('company') || ''),
          phone: String(fd.get('phone') || ''),
          subject: String(fd.get('series') || presetSeries || 'Evaporator Inquiry'),
        },
        dutyFields: {
          product_series: String(fd.get('series') || presetSeries),
          evaporation_capacity_kgh: String(fd.get('capacity') || presetCapacity),
          wetted_alloy: String(fd.get('alloy') || presetAlloy),
          feed_composition: String(fd.get('feed') || ''),
        },
        notes: String(fd.get('message') || ''),
        redirectToThankYou: true,
        thankYouPath: '/thank-you',
      })
      setSuccess(true)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send inquiry')
      setAnswer('')
      setRefreshKey((k) => k + 1)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 border border-[#e5e5e5] bg-white p-5 sm:grid-cols-2 sm:p-8">
      {showConfigSummary && (
        <div className="sm:col-span-2 flex flex-wrap items-center gap-2 border border-[#e5e5e5] bg-white p-3 text-xs">
          <span className="tabular uppercase tracking-[0.16em] text-fluid">Configuration</span>
          <span className="tabular text-ink">{presetCapacity ? `${Number(presetCapacity).toLocaleString('en-US')} kg/h` : 'Custom'}</span>
          <span className="text-muted-foreground">/</span>
          <span className="text-ink">{presetAlloy || 'TBD'}</span>
          <span className="text-muted-foreground">/</span>
          <span className="font-semibold text-ink">{presetSeries}</span>
        </div>
      )}

      <label className="text-sm font-medium text-ink">
        Name *
        <input required name="name" className={field} autoComplete="name" />
      </label>
      <label className="text-sm font-medium text-ink">
        Business Email *
        <input required type="email" name="email" className={field} autoComplete="email" />
      </label>

      <label className="text-sm font-medium text-ink sm:col-span-2">
        Product Series *
        <select required name="series" key={presetSeries} defaultValue={presetSeries || ''} className={field}>
          <option value="" disabled>
            Select a product series
          </option>
          {[presetSeries, ...seriesNames].filter((v, i, a) => v && a.indexOf(v) === i).map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>

      <label className="text-sm font-medium text-ink">
        Capacity (kg/h)
        <input name="capacity" key={presetCapacity} defaultValue={presetCapacity} inputMode="numeric" className={`${field} tabular`} />
      </label>
      <label className="text-sm font-medium text-ink">
        Wetted Alloy
        <input name="alloy" key={presetAlloy} defaultValue={presetAlloy} className={field} />
      </label>

      {!compact && (
        <>
          <label className="text-sm font-medium text-ink sm:col-span-2">
            Feed Composition
            <input name="feed" placeholder="Sodium chloride / sulfate / organics / pH" className={field} />
          </label>
          <label className="text-sm font-medium text-ink">
            Company
            <input name="company" autoComplete="organization" className={field} />
          </label>
          <label className="text-sm font-medium text-ink">
            Phone
            <input name="phone" type="tel" autoComplete="tel" className={field} />
          </label>
        </>
      )}

      <label className="text-sm font-medium text-ink sm:col-span-2">
        Message *
        <textarea
          required
          name="message"
          rows={4}
          className={field}
          placeholder="Feed composition, salt concentration, utility availability"
        />
      </label>

      <div className="sm:col-span-2">
        <InquiryCaptchaField
          refreshKey={refreshKey}
          onScopeChange={handleScopeChange}
          onTokenChange={handleTokenChange}
          answerValue={answer}
          onAnswerChange={setAnswer}
        />
      </div>

      {errorMsg && (
        <p role="alert" className="text-sm text-destructive sm:col-span-2">
          {errorMsg}
        </p>
      )}
      {success && (
        <p role="status" className="text-sm text-brand sm:col-span-2">
          Inquiry submitted. Redirecting... For immediate contact call {mobilePhone}.
        </p>
      )}

      <button
        type="submit"
        disabled={submitting || !token}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
      >
        {submitting ? 'Submitting...' : 'Send Inquiry'} <ArrowRight className="size-4" aria-hidden />
      </button>
    </form>
  )
}
