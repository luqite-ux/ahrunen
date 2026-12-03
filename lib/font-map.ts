import { siteTypographyStyle } from '@/lib/site-content/typography'

export const SITE_FONT_MAP: Record<string, string> = {
  'site-sans': "var(--font-jakarta), 'Inter', system-ui, sans-serif",
  'site-mono': 'var(--font-jetbrains), ui-monospace, monospace',
}

export function getTypoStyle(styles: unknown, path: string) {
  return siteTypographyStyle(styles, path, SITE_FONT_MAP)
}
