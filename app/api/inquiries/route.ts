import { NextRequest } from 'next/server'
import { createAdminSupabase, getAdminOrigin, getTenantId } from '@/lib/supabase/server'
import {
  createSupabaseCaptchaContextFromEnv,
  verifyCaptchaSubmission,
} from '@/lib/inquiry-captcha'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = (await req.json()) as Record<string, unknown>
  } catch {
    return Response.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const secret = process.env.CAPTCHA_SECRET?.trim()
  if (!secret) {
    return Response.json({ error: 'Verification service temporarily unavailable' }, { status: 503 })
  }

  const scope = String(body.captchaScope ?? '').trim()
  const token = String(body.captchaToken ?? '').trim()
  const answer = String(body.captchaAnswer ?? '').trim()

  try {
    const context = createSupabaseCaptchaContextFromEnv(process.env)
    const captcha = await verifyCaptchaSubmission({
      secret,
      ...context,
      scope,
      token,
      answer,
    })
    if (!captcha.ok) {
      return Response.json(
        {
          error:
            captcha.code === 'expired'
              ? 'Verification code expired. Please refresh and try again.'
              : 'Incorrect or used verification code. Please refresh and try again.',
          code: captcha.code,
        },
        { status: 400 },
      )
    }
  } catch {
    return Response.json({ error: 'Verification service error. Please refresh and try again.' }, { status: 400 })
  }

  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()
  const message = String(body.message ?? '').trim()
  const phone = String(body.phone ?? '').trim() || null
  const company = String(body.company ?? '').trim() || null
  const subject = String(body.subject ?? '').trim() || 'Website RFQ'

  if (!name || !email || !message) {
    return Response.json({ error: 'Name, business email, and message are required.' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Please provide a valid business email address.' }, { status: 400 })
  }

  const tenantId = getTenantId()
  const db = createAdminSupabase()
  const { data: inserted, error: insErr } = await db
    .from('inquiries')
    .insert({
      tenant_id: tenantId,
      name,
      email,
      phone,
      company,
      subject,
      message,
      status: 'unread',
    })
    .select('id')
    .single()

  if (insErr || !inserted?.id) {
    return Response.json({ error: 'Failed to submit inquiry. Please retry.' }, { status: 500 })
  }

  // Non-blocking notification to shared admin console after confirmed atomic write
  try {
    const notifyUrl = `${getAdminOrigin().replace(/\/+$/, '')}/api/inquiries/notify`
    const notifySecret = process.env.INQUIRY_NOTIFY_SECRET?.trim()
    await fetch(notifyUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(notifySecret ? { 'x-inquiry-notify-secret': notifySecret } : {}),
      },
      body: JSON.stringify({ tenantId, inquiryId: inserted.id }),
      signal: AbortSignal.timeout(4000),
    })
  } catch {
    // Non-fatal notification failure does not drop confirmed inquiry
  }

  return Response.json({ ok: true, id: inserted.id }, { status: 201 })
}
