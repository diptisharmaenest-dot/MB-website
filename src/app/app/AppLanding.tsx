'use client'

import { useEffect, useState } from 'react'
import { AppDownloadContent } from '@/components/sections/AppDownload'
import { detectPlatform, isAppLive, storeUrlFor, type AppPlatform } from '@/shared/data/app-download'

/** QR target: phones go straight to their store when live; otherwise the "coming soon" card. */
export default function AppLanding() {
  // Before launch there is no store to send anyone to, so the card is in the first paint
  // (no blank "Opening…" step and no jump). The badge order and the waitlist's platform
  // follow the real device once it is known.
  const [platform, setPlatform] = useState<AppPlatform | null>(isAppLive() ? null : 'desktop')

  useEffect(() => {
    const p = detectPlatform(navigator.userAgent)
    const url = storeUrlFor(p)
    if (url) {
      window.location.replace(url)
      return
    }
    setPlatform(p)
  }, [])

  return (
    <section className="bg-paper px-4 pb-16 pt-28 sm:pt-36">
      <div className={`relative mx-auto overflow-hidden rounded-[26px] border border-border-card bg-paper shadow-[0_30px_80px_-30px_rgba(42,31,24,0.35)] ${isAppLive() ? 'max-w-[780px]' : 'max-w-[540px]'}`}>
        <div className="px-6 pb-8 pt-7 sm:px-10 sm:pb-10 sm:pt-9">
          {platform ? (
            <AppDownloadContent platform={platform} source="app-page" headingAs="h1" showQr={platform === 'desktop' && isAppLive()} />
          ) : (
            <p className="py-16 text-center text-ink/60">Opening the app store…</p>
          )}
        </div>
      </div>
    </section>
  )
}
