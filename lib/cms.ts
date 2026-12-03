import 'server-only'
import { cache } from 'react'
import { cookies } from 'next/headers'
import { createAdminSupabase, getTenantId } from '@/lib/supabase/server'
import { getSiteContent, PREVIEW_COOKIE } from '@/lib/site-content/site-content'
import type { SiteSnapshot } from '@/lib/site-content/transport'
import type {
  ArticleDetail,
  ArticleSummary,
  CaseStudyItem,
  CategoryItem,
  CertItem,
  CncMachineItem,
  FaqGroup,
  HeroSlide,
  NavItem,
  ProductItem,
  QcStageItem,
  SectorItem,
} from './cms-types'

export type {
  ArticleDetail,
  ArticleSummary,
  CaseStudyItem,
  CategoryItem,
  CertItem,
  CncMachineItem,
  FaqGroup,
  HeroSlide,
  NavItem,
  ProductItem,
  QcStageItem,
  SectorItem,
}

export function resolveI18n(
  map: Record<string, unknown> | null | undefined,
  locale: string,
  defaultLang = 'en',
  fallbackText?: string | null,
): string {
  if (map && typeof map === 'object') {
    const req = map[locale]
    if (typeof req === 'string' && req.trim()) return req.trim()
    const def = map[defaultLang]
    if (typeof def === 'string' && def.trim()) return def.trim()
    for (const v of Object.values(map)) {
      if (typeof v === 'string' && v.trim()) return v.trim()
    }
  }
  return typeof fallbackText === 'string' ? fallbackText.trim() : ''
}

export function publicOriginFromHost(): string {
  const dom = process.env.SITE_CONTENT_DOMAIN?.trim().replace(/\/+$/, '') || 'runenevaporator.com'
  return /^https?:\/\//i.test(dom) ? dom : `https://${dom}`
}

export interface SiteBundle {
  tenantId: string
  defaultLanguage: string
  supportedLanguages: string[]
  legalName: string
  shortBrand: string
  abbr: string
  established: string
  uscc: string
  mobilePhone: string
  landlinePhone: string
  legacySite: string
  address: string
  email: string | null
  logoUrl: string
  faviconUrl: string
  seoTitle: string
  seoDescription: string
  seoKeywords: string
  siteTitle: string
  siteTagline: string
  siteDescription: string
  domain: string
  slides: HeroSlide[]
  facilityImage: string
  workshopImage: string
  exportFlatbedImage: string
  russiaFatVesselsImage: string
  workshopGallery: { src: string; alt: string; caption: string }[]
  cases: CaseStudyItem[]
  certificates: CertItem[]
  clients: string[]
  sectors: SectorItem[]
  cncMachinery: CncMachineItem[]
  rndPartners: string[]
  qcStages: QcStageItem[]
  faqGroups: FaqGroup[]
  companyFacts: { label: string; value: string }[]
  navItems: NavItem[]
  simulatorIntro: {
    eyebrow: string
    title: string
    lead: string
    styles?: Record<string, { fontFamily?: string; fontWeight?: number; fontSizeDesktop?: number; fontSizeMobile?: number }>
  }
  aboutIntro: {
    title: string
    lead: string
    styles?: Record<string, { fontFamily?: string; fontWeight?: number; fontSizeDesktop?: number; fontSizeMobile?: string | number }>
  }
  heroStyles?: Record<string, { fontFamily?: string; fontWeight?: number; fontSizeDesktop?: number; fontSizeMobile?: number }>
  navStyles?: Record<string, { fontFamily?: string; fontWeight?: number; fontSizeDesktop?: number; fontSizeMobile?: number }>
  contentVersion: string | null
  snapshot: SiteSnapshot | null
  isPreview: boolean
}

export const getSiteBundle = cache(async (locale = 'en'): Promise<SiteBundle> => {
  const tenantId = getTenantId()
  const db = createAdminSupabase()
  const cookieStore = await cookies()
  const isPreview = Boolean(cookieStore.get(PREVIEW_COOKIE)?.value)

  const [{ data: tenant, error: tErr }, { data: mediaRows, error: mErr }, snapshot] = await Promise.all([
    db.from('tenants').select('*').eq('id', tenantId).single(),
    db.from('media_assets').select('id, url, alt_i18n').eq('tenant_id', tenantId).eq('is_archived', false),
    getSiteContent(locale),
  ])

  if (tErr || !tenant) {
    throw new Error(`Unable to load tenant record: ${tErr?.message ?? 'not found'}`)
  }
  if (mErr) {
    throw new Error(`Unable to load media assets: ${mErr.message}`)
  }

  const defaultLang = tenant.default_language || 'en'
  const mediaById = new Map((mediaRows || []).map((m) => [m.id, m]))
  const ex = (tenant.extra_settings || {}) as Record<string, unknown>
  const r2Gallery = (ex.r2_media_gallery || {}) as Record<string, unknown>

  const homePage = snapshot?.pages.find((p) => p.path === '/')
  const findMod = (type: string) => homePage?.modules.find((m) => m.type === type)

  const heroMod = findMod('hero')
  const rawSlides = (heroMod?.values?.slides as Array<Record<string, unknown>> | undefined) || []
  const bannerUrls = Array.isArray(r2Gallery.banners) ? (r2Gallery.banners as string[]) : []

  const slides: HeroSlide[] = rawSlides.length
    ? rawSlides.map((s, idx) => {
        const imgObj = s.desktop_image as { assetId?: string; alt?: string } | undefined
        const mobObj = s.mobile_image as { assetId?: string; alt?: string } | undefined
        const mediaRow = imgObj?.assetId ? mediaById.get(imgObj.assetId) : null
        const mobRow = mobObj?.assetId ? mediaById.get(mobObj.assetId) : null
        const fallbackUrl = bannerUrls[idx] || ''
        return {
          id: String(s.id || `banner-${idx + 1}`),
          src: mediaRow?.url || fallbackUrl,
          mobileSrc: mobRow?.url || mediaRow?.url || fallbackUrl,
          alt: String(imgObj?.alt || resolveI18n(mediaRow?.alt_i18n as Record<string, unknown> | undefined, locale, defaultLang) || ''),
          title: String(s.title || ''),
          cta: String(s.cta_label || ''),
          href: String(s.cta_href || '/products'),
          side: s.side === 'right' ? 'right' : 'left',
        }
      })
    : []

  const navMod = findMod('navigation')
  const rawNav = (navMod?.values?.items as Array<Record<string, unknown>> | undefined) || []
  const navItems: NavItem[] = rawNav.map((n, idx) => ({
    id: String(n.id || `nav-${idx + 1}`),
    label: String(n.label || ''),
    href: String(n.href || '/'),
  }))

  const simMod = findMod('simulator_intro')
  const aboutMod = findMod('about_intro')
  const aboutImgObj = aboutMod?.values?.facility_image as { assetId?: string } | undefined
  const workshopImgObj = aboutMod?.values?.workshop_image as { assetId?: string } | undefined
  const rawEmail = tenant.public_contact_email || tenant.contact_email || null
  const publicEmail = typeof rawEmail === 'string' && rawEmail.trim() && !/\.internal$/i.test(rawEmail.trim()) ? rawEmail.trim() : null

  return {
    tenantId,
    defaultLanguage: defaultLang,
    supportedLanguages: Array.isArray(tenant.supported_languages) && tenant.supported_languages.length ? tenant.supported_languages : ['en'],
    legalName: String(ex.english_legal_name || ''),
    shortBrand: String(ex.brand_short_name || ''),
    abbr: String(ex.abbr || ''),
    established: String(ex.established || '2018'),
    uscc: String(ex.uscc || ''),
    mobilePhone: String(tenant.contact_phone || ''),
    landlinePhone: String(ex.landline || ''),
    legacySite: String(ex.legacy_website || ''),
    address: resolveI18n(tenant.contact_address_i18n, locale, defaultLang, tenant.contact_address_short),
    email: publicEmail,
    logoUrl: String(tenant.logo_url || ''),
    faviconUrl: String(tenant.favicon_url || ''),
    siteTitle: resolveI18n(tenant.site_title_i18n, locale, defaultLang),
    siteTagline: resolveI18n(tenant.site_tagline_i18n, locale, defaultLang),
    siteDescription: resolveI18n(tenant.site_description_i18n, locale, defaultLang),
    seoTitle: resolveI18n(tenant.seo_title_i18n, locale, defaultLang),
    seoDescription: resolveI18n(tenant.seo_description_i18n, locale, defaultLang),
    seoKeywords: resolveI18n(tenant.seo_keywords_i18n, locale, defaultLang),
    domain: String(tenant.domain || 'runenevaporator.com'),
    slides,
    facilityImage:
      (aboutImgObj?.assetId ? mediaById.get(aboutImgObj.assetId)?.url : undefined) || String(r2Gallery.facility || ''),
    workshopImage:
      (workshopImgObj?.assetId ? mediaById.get(workshopImgObj.assetId)?.url : undefined) || String(r2Gallery.workshop || ''),
    exportFlatbedImage: String(r2Gallery.export_flatbed || ''),
    russiaFatVesselsImage: String(r2Gallery.russia_fat_vessels || ''),
    workshopGallery: Array.isArray(r2Gallery.workshop_gallery)
      ? (r2Gallery.workshop_gallery as { src: string; alt: string; caption: string }[])
      : [],
    cases: Array.isArray(ex.cases) ? (ex.cases as CaseStudyItem[]) : [],
    certificates: Array.isArray(ex.certificates) ? (ex.certificates as CertItem[]) : [],
    clients: Array.isArray(ex.clients) ? (ex.clients as string[]) : [],
    sectors: Array.isArray(ex.sectors) ? (ex.sectors as SectorItem[]) : [],
    cncMachinery: Array.isArray(ex.cnc_machinery) ? (ex.cnc_machinery as CncMachineItem[]) : [],
    rndPartners: Array.isArray(ex.rnd_partners) ? (ex.rnd_partners as string[]) : [],
    qcStages: Array.isArray(ex.qc_stages) ? (ex.qc_stages as QcStageItem[]) : [],
    faqGroups: Array.isArray(ex.faq_groups) ? (ex.faq_groups as FaqGroup[]) : [],
    companyFacts: Array.isArray(ex.company_facts) ? (ex.company_facts as { label: string; value: string }[]) : [],
    navItems,
    simulatorIntro: {
      eyebrow: String(simMod?.values?.eyebrow || ''),
      title: String(simMod?.values?.title || ''),
      lead: String(simMod?.values?.lead || ''),
      styles: simMod?.styles,
    },
    aboutIntro: {
      title: String(aboutMod?.values?.title || ''),
      lead: String(aboutMod?.values?.lead || ''),
      styles: aboutMod?.styles as Record<string, { fontFamily?: string; fontWeight?: number; fontSizeDesktop?: number; fontSizeMobile?: number }> | undefined,
    },
    heroStyles: heroMod?.styles,
    navStyles: navMod?.styles,
    contentVersion: snapshot?.version ?? null,
    snapshot,
    isPreview,
  }
})

export const getCategories = cache(async (locale = 'en'): Promise<CategoryItem[]> => {
  const tenantId = getTenantId()
  const db = createAdminSupabase()
  const { data, error } = await db
    .from('product_categories')
    .select('*')
    .eq('tenant_id', tenantId)
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
  if (error) throw new Error(`Categories query failed: ${error.message}`)

  const spans: Record<string, string> = {
    mvr: '500 - 3,500+ kg/h',
    multi: '3,000 - 30,000 kg/h',
    tvr: '1,000 - 15,000 kg/h',
    extraction: '50 - 500 kg/h',
  }

  return (data || []).map((c) => ({
    id: String(c.id),
    slug: String(c.slug),
    label: resolveI18n(c.name_i18n, locale, 'en', c.name_en || c.name),
    shortNote: resolveI18n(c.description_i18n, locale, 'en', c.description_en || c.description),
    capacitySpan: spans[String(c.slug)] || '',
    href: `/products?category=${encodeURIComponent(String(c.slug))}`,
  }))
})

function mapProductRow(p: Record<string, unknown>, locale = 'en'): ProductItem {
  const ed = (p.extra_data || {}) as Record<string, unknown>
  const specsObj = (p.specs || {}) as Record<string, unknown>
  const featLines = resolveI18n(p.features_i18n as Record<string, unknown>, locale, 'en', p.features as string)
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean)
  const rawGallery = Array.isArray(ed.gallery) ? (ed.gallery as { src: string; alt: string }[]) : []
  const seoTitleI18n = ed.seo_title_i18n as Record<string, unknown> | undefined
  const seoDescI18n = ed.seo_description_i18n as Record<string, unknown> | undefined

  return {
    id: String(p.id),
    slug: String(p.slug),
    model: String(p.model || ''),
    name: resolveI18n(p.name_i18n as Record<string, unknown>, locale, 'en', (p.name_en || p.name) as string),
    category: String(p.category_slug || ''),
    categoryLabel: String(p.category || ''),
    capacity: String(ed.capacity || ''),
    maxKgh: typeof ed.maxKgh === 'number' ? ed.maxKgh : null,
    weightSpec: String(ed.weightSpec || ''),
    alloys: Array.isArray(ed.alloys) ? (ed.alloys as string[]) : [],
    moq: String(ed.moq || '1 Set'),
    leadTime: String(ed.leadTime || '60-80 days'),
    fit: resolveI18n(p.description_i18n as Record<string, unknown>, locale, 'en', (p.description_en || p.description) as string),
    summary: resolveI18n(p.overview_i18n as Record<string, unknown>, locale, 'en', (p.overview_en || p.overview) as string),
    processFlow: featLines,
    specs: Object.entries(specsObj).map(([label, value]) => ({ label, value: String(value) })),
    img: String(p.image_url || ''),
    gallery: rawGallery.length ? rawGallery : p.image_url ? [{ src: String(p.image_url), alt: String(p.name || '') }] : [],
    seoTitle: resolveI18n(seoTitleI18n, locale, 'en') || undefined,
    seoDescription: resolveI18n(seoDescI18n, locale, 'en') || undefined,
  }
}

export const getProducts = cache(async (locale = 'en'): Promise<ProductItem[]> => {
  const tenantId = getTenantId()
  const db = createAdminSupabase()
  const { data, error } = await db
    .from('products')
    .select('*')
    .eq('tenant_id', tenantId)
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
  if (error) throw new Error(`Products query failed: ${error.message}`)
  return (data || []).map((row) => mapProductRow(row as Record<string, unknown>, locale))
})

export const getProductBySlug = cache(async (slug: string, locale = 'en'): Promise<ProductItem | null> => {
  const tenantId = getTenantId()
  const db = createAdminSupabase()
  const { data, error } = await db
    .from('products')
    .select('*')
    .eq('tenant_id', tenantId)
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle()
  if (error || !data) return null
  return mapProductRow(data as Record<string, unknown>, locale)
})

export const getArticles = cache(async (locale = 'en'): Promise<ArticleSummary[]> => {
  const tenantId = getTenantId()
  const db = createAdminSupabase()
  const { data, error } = await db
    .from('articles')
    .select('id, slug, title, title_en, title_i18n, excerpt, excerpt_en, excerpt_i18n, featured_image, published_at, updated_at')
    .eq('tenant_id', tenantId)
    .eq('is_published', true)
    .is('archived_at', null)
    .order('sort_order', { ascending: true })
    .order('published_at', { ascending: false, nullsFirst: false })
    .order('id', { ascending: true })
  if (error) throw new Error(`Articles query failed: ${error.message}`)

  return (data || []).map((a) => ({
    id: String(a.id),
    slug: String(a.slug),
    title: resolveI18n(a.title_i18n as Record<string, unknown>, locale, 'en', a.title_en || a.title),
    excerpt: resolveI18n(a.excerpt_i18n as Record<string, unknown>, locale, 'en', a.excerpt_en || a.excerpt),
    featuredImage: a.featured_image ? String(a.featured_image) : null,
    publishedAt: a.published_at ? String(a.published_at) : null,
    updatedAt: a.updated_at ? String(a.updated_at) : null,
  }))
})

export const getArticleBySlug = cache(async (slug: string, locale = 'en'): Promise<ArticleDetail | null> => {
  const tenantId = getTenantId()
  const db = createAdminSupabase()
  const { data, error } = await db
    .from('articles')
    .select('*')
    .eq('tenant_id', tenantId)
    .eq('slug', slug)
    .eq('is_published', true)
    .is('archived_at', null)
    .maybeSingle()
  if (error || !data) return null
  return {
    id: String(data.id),
    slug: String(data.slug),
    title: resolveI18n(data.title_i18n as Record<string, unknown>, locale, 'en', data.title_en || data.title),
    excerpt: resolveI18n(data.excerpt_i18n as Record<string, unknown>, locale, 'en', data.excerpt_en || data.excerpt),
    content: resolveI18n(data.content_i18n as Record<string, unknown>, locale, 'en', data.content_en || data.content),
    featuredImage: data.featured_image ? String(data.featured_image) : null,
    publishedAt: data.published_at ? String(data.published_at) : null,
    updatedAt: data.updated_at ? String(data.updated_at) : null,
    seoTitle: data.seo_title ? String(data.seo_title) : undefined,
    seoDescription: data.seo_description ? String(data.seo_description) : undefined,
  }
})
