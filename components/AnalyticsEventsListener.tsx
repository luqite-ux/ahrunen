'use client'

import { useEffect } from 'react'
import { initStandardConversionTracking } from '@/lib/analytics-events'

export default function AnalyticsEventsListener() {
  useEffect(() => {
    return initStandardConversionTracking({ locales: ['en'], thankYouSegment: 'thank-you' })
  }, [])
  return null
}
