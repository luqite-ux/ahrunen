export const dynamic = 'force-dynamic'

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; reason?: string }>
}) {
  const sp = await searchParams
  const err = sp.error || (sp.reason === 'unauthorized' ? 'Please sign in to access the site administration console.' : '')

  return (
    <div className="mx-auto flex min-h-[75vh] w-full max-w-md flex-col justify-center bg-white px-4 py-16">
      <div className="border border-[#e5e5e5] bg-white p-8">
        <p className="tabular text-xs font-medium uppercase tracking-[0.2em] text-fluid">Management Console</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink">Runen Environment Admin</h1>
        <p className="mt-2 text-sm text-muted-foreground">Sign in with your administrator credentials.</p>

        {err && (
          <div role="alert" className="mt-4 rounded-md border border-destructive/30 bg-white p-3 text-sm text-destructive">
            {err}
          </div>
        )}

        <form action="/api/auth/login" method="post" className="mt-6 space-y-4">
          <label className="block text-sm font-medium text-ink">
            Email
            <input
              type="email"
              name="email"
              required
              autoComplete="username"
              className="mt-1.5 w-full rounded-md border border-[#e5e5e5] bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand"
            />
          </label>
          <label className="block text-sm font-medium text-ink">
            Password
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="mt-1.5 w-full rounded-md border border-[#e5e5e5] bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  )
}
