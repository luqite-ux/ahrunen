import { randomUUID } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { createAdminSupabase, getTenantId } from '@/lib/supabase/server'
import { SESSION_COOKIE, TENANT_COOKIE } from '@/lib/admin-session'

const SESSION_DAYS = 7

function loginError(request: NextRequest, message: string) {
  const target = new URL('/admin/login', request.url)
  target.searchParams.set('error', message)
  return NextResponse.redirect(target, 303)
}

export async function POST(request: NextRequest) {
  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return loginError(request, 'Invalid login submission.')
  }

  const email = String(formData.get('email') || '').toLowerCase().trim()
  const password = String(formData.get('password') || '')
  if (!email || !password) return loginError(request, 'Please provide both email and password.')

  const tenantId = getTenantId()
  const db = createAdminSupabase()

  const { data: user, error: uErr } = await db
    .from('admin_users')
    .select('id, email, password_hash, role, is_active, tenant_id')
    .eq('email', email)
    .maybeSingle()

  if (uErr || !user) return loginError(request, 'Invalid email or password.')
  if (!user.is_active) return loginError(request, 'This administrator account is inactive.')
  if (user.tenant_id !== null && user.tenant_id !== tenantId && user.role !== 'superadmin') {
    return loginError(request, 'Account does not belong to this workspace.')
  }

  const valid = await bcrypt.compare(password, user.password_hash)
  if (!valid) return loginError(request, 'Invalid email or password.')

  const token = randomUUID()
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000)
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || null
  const ua = request.headers.get('user-agent') || null

  const { error: insErr } = await db.from('admin_user_sessions').insert({
    admin_user_id: user.id,
    token,
    expires_at: expiresAt.toISOString(),
    ip,
    user_agent: ua,
  })
  if (insErr) return loginError(request, 'Unable to initialize session.')

  await db.from('admin_users').update({ last_login_at: new Date().toISOString() }).eq('id', user.id)

  const secure = request.nextUrl?.protocol === 'https:' || process.env.NODE_ENV === 'production'
  const response = NextResponse.redirect(new URL('/admin', request.url), 303)
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  })
  response.cookies.set(TENANT_COOKIE, tenantId, {
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  })
  return response
}
