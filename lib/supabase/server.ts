import 'server-only'
import { createClient } from '@supabase/supabase-js'

function cleanEnv(val: string | undefined): string {
  return (val ?? '').replace(/[\r\n]/g, '').trim()
}

export function getTenantId(): string {
  const id = cleanEnv(process.env.NEXT_PUBLIC_TENANT_ID)
  if (!id) throw new Error('NEXT_PUBLIC_TENANT_ID is required')
  return id
}

export function getAdminOrigin(): string {
  return cleanEnv(process.env.NEXT_PUBLIC_ADMIN_URL) || 'https://admin.globle-trade.com'
}

export function createAdminSupabase() {
  const url = cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_URL)
  const key = cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY)
  if (!url || !key) throw new Error('Supabase server environment variables are not configured')
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

export function createPublicSupabase() {
  const url = cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_URL)
  const key = cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) || cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY)
  if (!url || !key) throw new Error('Supabase client environment variables are not configured')
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
