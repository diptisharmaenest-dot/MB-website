'use client'

import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LuX } from 'react-icons/lu'

/** The "How to place an order" walkthrough (portrait, about 30 seconds, with sound). */
export const HOW_TO_ORDER_VIDEO = '/videos/how-to-order.mp4'

/**
 * Video pop-up for "How to order". Opens playing (the click that opened it lets sound play);
 * closes with the ✕, Esc or a click outside, and stops the video when closed.
 */
export function HowToOrderModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey, true)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey, true)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="how-to-order"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="How to place an order on Mother Bhojan"
            className="relative"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={HOW_TO_ORDER_VIDEO}
              className="block aspect-[1080/2304] h-auto max-h-[86svh] w-[min(400px,calc(100vw-2rem))] rounded-[22px] bg-black object-contain shadow-2xl"
              style={{ maxWidth: 'calc(86svh * 1080 / 2304)' }}
              controls
              autoPlay
              playsInline
              preload="auto"
              controlsList="nodownload"
            >
              Your browser cannot play this video.
            </video>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="absolute -right-2 -top-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-lg transition hover:scale-105 sm:-right-4 sm:-top-4"
            >
              <LuX className="h-5 w-5" aria-hidden />
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
