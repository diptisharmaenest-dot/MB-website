'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { ROUTES } from '@/shared/seo'

/** Kitchen store pages (/kitchens/<slug>) are the cook's own branded store — no site header/footer. */
export function isStorePage(pathname: string | null) {
  return !!pathname && pathname.startsWith(`${ROUTES.kitchens}/`)
}

export default function SiteChrome({
  header,
  footer,
  children,
}: {
  header: ReactNode
  footer: ReactNode
  children: ReactNode
}) {
  const pathname = usePathname()
  const store = isStorePage(pathname)
  return (
    <>
      {/* Keyboard users can jump past the header; hidden until it gets focus. */}
      <a
        href="#main-content"
        className="sr-only z-[200] rounded-xl bg-ink px-4 py-3 text-[15px] font-bold !text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      {store ? null : header}
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      {store ? null : footer}
    </>
  )
}
