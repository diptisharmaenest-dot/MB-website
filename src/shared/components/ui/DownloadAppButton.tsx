'use client'

import type { MouseEvent, ReactNode } from 'react'
import Link from 'next/link'
import { useAppDownload } from '@/providers/AppDownloadProvider'
import { APP_LANDING_PATH, androidOpenAppUrl } from '@/shared/data/app-download'
import Button, { type ButtonVariant } from './Button'

type DownloadAppButtonProps = {
  /** Where the click came from — sent with notify-me entries. */
  source: string
  children?: ReactNode
  /** Label when the app is confirmed installed (Android). Defaults to "Open app". */
  openLabel?: ReactNode
  /** 'none' renders a plain button that keeps the caller's own classes untouched. */
  variant?: ButtonVariant
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  className?: string
  onClick?: () => void
}

/**
 * Customer-app CTA.
 * - App confirmed installed (Android Chrome): shows `openLabel` and opens the app.
 * - Otherwise: opens the download popup (desktop QR / phone bottom sheet).
 * Rendered as a link to /app so search engines can follow it; a plain click still opens the popup,
 * and Ctrl/Cmd-click or middle-click opens /app in a new tab.
 */
export default function DownloadAppButton({
  source,
  children = 'Download app',
  openLabel = 'Open app',
  variant = 'customer',
  size,
  fullWidth,
  className,
  onClick,
}: DownloadAppButtonProps) {
  const { appInstalled, openDownload } = useAppDownload()
  const openUrl = appInstalled ? androidOpenAppUrl() : ''

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    onClick?.()
    if (openUrl) {
      window.location.href = openUrl
      return
    }
    openDownload(source)
  }

  const label = openUrl ? openLabel : children

  if (variant === 'none') {
    return (
      <Link href={APP_LANDING_PATH} className={className} onClick={handleClick}>
        {label}
      </Link>
    )
  }

  return (
    <Button href={APP_LANDING_PATH} variant={variant} size={size} fullWidth={fullWidth} className={className} onClick={handleClick}>
      {label}
    </Button>
  )
}
