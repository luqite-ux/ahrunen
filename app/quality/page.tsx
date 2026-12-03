import type { Metadata } from 'next'
import QualityPageClient from '@/components/QualityPageClient'
import { getSiteBundle, publicOriginFromHost } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const origin = publicOriginFromHost()
  return {
    title: 'Quality & Certificates',
    description:
      '15 registered certificates & IP credentials, 4-stage witnessed FAT inspection workflow, and CNC workshop fabrication machinery at Runen Environment.',
    alternates: { canonical: `${origin}/quality` },
  }
}

export default async function QualityPage() {
  const bundle = await getSiteBundle('en')
  return (
    <QualityPageClient
      certificates={bundle.certificates}
      qcStages={bundle.qcStages}
      cncMachinery={bundle.cncMachinery}
      workshopImage={bundle.workshopImage}
    />
  )
}
