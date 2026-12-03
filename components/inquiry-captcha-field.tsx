'use client'

import { useCallback, useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import {
  createInquiryCaptchaScope,
  createLatestCaptchaRequestController,
} from '@/lib/inquiry-captcha-scope'

type CaptchaResponse = {
  svg: string
  token: string
  expiresAt: number
}

type InquiryCaptchaFieldProps = {
  tokenName?: string
  answerName?: string
  scopeName?: string
  refreshKey?: number
  className?: string
  onScopeChange?: (scope: string) => void
  onTokenChange?: (token: string) => void
  answerValue?: string
  onAnswerChange?: (answer: string) => void
}

export function InquiryCaptchaField({
  tokenName = 'captchaToken',
  answerName = 'captchaAnswer',
  scopeName = 'captchaScope',
  refreshKey = 0,
  className = '',
  onScopeChange,
  onTokenChange,
  answerValue,
  onAnswerChange,
}: InquiryCaptchaFieldProps) {
  const [scope] = useState(() => createInquiryCaptchaScope())
  const [requests] = useState(() => createLatestCaptchaRequestController())
  const [challenge, setChallenge] = useState<CaptchaResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    onScopeChange?.(scope)
  }, [onScopeChange, scope])

  const refresh = useCallback(async () => {
    const request = requests.begin()
    setLoading(true)
    setError('')
    setChallenge(null)
    onTokenChange?.('')
    try {
      const response = await fetch(`/api/captcha?scope=${encodeURIComponent(scope)}`, {
        cache: 'no-store',
        signal: request.signal,
      })
      if (!response.ok) throw new Error('captcha unavailable')
      const body = (await response.json()) as CaptchaResponse
      if (!body.svg || !body.token) throw new Error('invalid captcha response')
      if (!requests.isCurrent(request)) return
      setChallenge(body)
      onTokenChange?.(body.token)
    } catch {
      if (!requests.isCurrent(request)) return
      setError('Failed to load verification image. Click refresh.')
    } finally {
      if (requests.isCurrent(request)) setLoading(false)
    }
  }, [onTokenChange, requests, scope])

  useEffect(() => {
    void refresh()
    return () => requests.abortCurrent()
  }, [refresh, refreshKey, requests])

  return (
    <div className={className}>
      <label htmlFor={`${scope}-${answerName}`} className="mb-1.5 block text-sm font-medium text-ink">
        Verification Code *
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-11 w-36 items-center justify-center overflow-hidden rounded-md border border-[#e5e5e5] bg-white">
          {challenge ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(challenge.svg)}`}
              alt="4-digit security verification image"
              width={144}
              height={44}
            />
          ) : (
            <span className="px-2 text-center text-xs text-muted-foreground">{loading ? 'Loading...' : 'Unavailable'}</span>
          )}
        </div>
        <button
          type="button"
          onClick={() => void refresh()}
          aria-label="Refresh verification code"
          className="flex size-10 items-center justify-center rounded-md border border-[#e5e5e5] bg-white text-ink transition-colors hover:border-brand hover:text-brand"
        >
          <RefreshCw className="size-4" aria-hidden />
        </button>
        <input type="hidden" name={scopeName} value={scope} />
        <input type="hidden" name={tokenName} value={challenge?.token ?? ''} />
        <input
          key={challenge?.token ?? refreshKey}
          id={`${scope}-${answerName}`}
          name={answerName}
          type="text"
          required
          disabled={!challenge}
          minLength={4}
          maxLength={4}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          inputMode="text"
          value={answerValue}
          onChange={onAnswerChange ? (e) => onAnswerChange(e.target.value) : undefined}
          placeholder="4 characters"
          aria-describedby={error ? `${scope}-${answerName}-error` : undefined}
          className="tabular h-11 w-44 rounded-md border border-[#e5e5e5] bg-white px-3 text-sm uppercase tracking-[0.18em] text-ink placeholder:normal-case placeholder:tracking-normal outline-none focus:border-brand focus:ring-1 focus:ring-brand disabled:cursor-not-allowed disabled:bg-white disabled:opacity-60"
        />
      </div>
      {error && (
        <p id={`${scope}-${answerName}-error`} role="alert" className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
