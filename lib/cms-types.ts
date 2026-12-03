export interface CategoryItem {
  id: string
  slug: string
  label: string
  shortNote: string
  capacitySpan: string
  href: string
}

export interface ProductItem {
  id: string
  slug: string
  model: string
  name: string
  category: string
  categoryLabel: string
  capacity: string
  maxKgh: number | null
  weightSpec: string
  alloys: string[]
  moq: string
  leadTime: string
  fit: string
  summary: string
  processFlow: string[]
  specs: { label: string; value: string }[]
  img: string
  gallery: { src: string; alt: string }[]
  seoTitle?: string
  seoDescription?: string
}

export interface CertItem {
  id: string
  title: string
  ref: string
  kind: string
  img: string
  scope?: string
}

export interface CaseStudyItem {
  id: string
  client: string
  sector: string
  system: string
  img: string
  alt: string
  summary: string
}

export interface SectorItem {
  id: string
  title: string
  feedChallenge: string
  recommendedSeries: string
  alloys: string
  referenceClients: string
}

export interface FaqGroup {
  id: string
  label: string
  items: { id: string; q: string; a: string }[]
}

export interface CncMachineItem {
  model: string
  function: string
}

export interface QcStageItem {
  step: string
  title: string
  desc: string
}

export interface ArticleSummary {
  id: string
  slug: string
  title: string
  excerpt: string
  featuredImage: string | null
  publishedAt: string | null
  updatedAt: string | null
}

export interface ArticleDetail extends ArticleSummary {
  content: string
  seoTitle?: string
  seoDescription?: string
}

export interface HeroSlide {
  id: string
  src: string
  mobileSrc?: string
  alt: string
  title: string
  cta: string
  href: string
  side: 'left' | 'right'
}

export interface NavItem {
  id: string
  label: string
  href: string
}

export function modelForCapacity(cap: number): string {
  if (cap <= 500) return 'Extraction & Concentration Equipment'
  if (cap <= 1500) return 'ANRE-MVR1.5T Compact MVR Skid'
  if (cap <= 3500) return 'ANRE-MVR3.5T Twin-Tower MVR Evaporator'
  if (cap <= 5000) return 'Double-Effect Evaporator'
  return 'Triple-Effect Evaporator'
}
