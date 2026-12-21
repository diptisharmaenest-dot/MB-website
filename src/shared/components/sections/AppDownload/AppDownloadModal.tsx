'use client'

import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { EASE } from '@/shared/lib/motion'
import { isAppLive, type AppPlatform } from '@/shared/data/app-download'
import AppDownloadContent from './AppDownloadContent'

type AppDownloadModalProps = {
  open: boolean
  source: string
  platform: AppPlatform
  onClose: () => void
}

/** Desktop: centered card, with the QR once the app is live. Phones: bottom sheet with store buttons (no QR). */
export default function AppDownloadModal({ open, source, platform, onClose }: AppDownloadModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const isPhone = platform !== 'desktop'
  const showQr = !isPhone && isAppLive()

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const opener = document.activeElement as HTMLElement | null
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab') return
      // Keep Tab inside the popup.
      const items = dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input')
      if (!items?.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    // Desktop: start in the number/email field. Phones: focus Close, so the keyboard
    // does not jump up over the sheet before the visitor has read it.
    const input = isPhone ? null : dialogRef.current?.querySelector<HTMLInputElement>('input')
    ;(input ?? closeRef.current)?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      opener?.focus({ preventScroll: true })
    }
  }, [open, onClose, isPhone])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="app-download"
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Close"
            tabIndex={-1}
            className="absolute inset-0 cursor-default bg-ink/60 backdrop-blur-[3px]"
            onClick={onClose}
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="app-download-title"
            className={clsx(
              'relative max-h-[92dvh] w-full overflow-x-hidden overflow-y-auto overscroll-contain rounded-t-[26px] bg-paper shadow-[0_30px_80px_-20px_rgba(42,31,24,0.55)] sm:rounded-[26px]',
              showQr ? 'sm:max-w-[780px]' : 'sm:max-w-[540px]',
            )}
            initial={isPhone ? { y: '100%' } : { opacity: 0, y: 24, scale: 0.97 }}
            animate={isPhone ? { y: 0 } : { opacity: 1, y: 0, scale: 1 }}
            exit={isPhone ? { y: '100%' } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-ink/15 sm:hidden" aria-hidden />

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-5 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-card bg-white text-ink/75 transition hover:text-ink"
            >
              <FiX className="h-5 w-5" aria-hidden />
            </button>

            <div className="relative px-6 pb-8 pt-6 sm:px-10 sm:pb-10 sm:pt-9 [@media(max-height:700px)]:pb-6 [@media(max-height:700px)]:pt-4">
              <AppDownloadContent
                platform={platform}
                source={source}
                showQr={showQr}
                headingId="app-download-title"
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
