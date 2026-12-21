'use client'

import type { StaticImageData } from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { isRemoteImageUrl } from '@/shared/lib'
import { RADIUS_CARD } from '@/components'
import { mLogo } from '@/assets'

const MIN = 5
const MAX = 95
const KEY_STEP = 5

/** A side's label is fully visible above 35% of the width and gone below 15%. */
function labelOpacity(sideShare: number) {
  return Math.min(1, Math.max(0, (sideShare - 15) / 20))
}

type ImageSource = string | StaticImageData

function imageSrc(src: ImageSource): string {
  return typeof src === 'string' ? src : src.src
}

type ImageCompareSliderProps = {
  beforeSrc: ImageSource
  afterSrc: ImageSource
  beforeLabel?: string
  afterLabel?: string
  beforeAlt: string
  afterAlt: string
  className?: string
  heightClassName?: string
  imageSizes?: string
  imageClassName?: string
}

export default function ImageCompareSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = 'Original',
  afterLabel = 'Enhanced',
  beforeAlt,
  afterAlt,
  className,
  heightClassName = 'h-[260px]',
  imageSizes = '252px',
  imageClassName = 'object-cover',
}: ImageCompareSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(50)
  const draggingRef = useRef(false)
  const touchedRef = useRef(false)

  // Once, when the slider first scrolls into view, sweep the divider left and right so it reads as
  // draggable. Skipped for reduced motion, and stopped as soon as the person touches it.
  useEffect(() => {
    const el = containerRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const duration = 2200
        const tick = (now: number) => {
          if (touchedRef.current) return
          const t = Math.min(1, (now - start) / duration)
          setPosition(50 - 28 * Math.sin(t * Math.PI * 2) * (1 - t * 0.35))
          if (t < 1) frame = requestAnimationFrame(tick)
          else setPosition(50)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  // Divider at `position%` from the left — original fills that width, enhanced fills the rest.
  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return

    const { left, width } = el.getBoundingClientRect()
    const ratio = ((clientX - left) / width) * 100
    setPosition(Math.min(MAX, Math.max(MIN, ratio)))
  }, [])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true
    touchedRef.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    updatePosition(event.clientX)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    updatePosition(event.clientX)
  }

  const stopDragging = () => {
    draggingRef.current = false
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const next = {
      ArrowLeft: position - KEY_STEP,
      ArrowDown: position - KEY_STEP,
      ArrowRight: position + KEY_STEP,
      ArrowUp: position + KEY_STEP,
      Home: MIN,
      End: MAX,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    touchedRef.current = true
    setPosition(Math.min(MAX, Math.max(MIN, next)))
  }

  return (
    <div
      ref={containerRef}
      className={clsx(
        `relative w-full cursor-ew-resize touch-pan-y select-none overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verified-dark ${RADIUS_CARD}`,
        heightClassName,
        className,
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      onKeyDown={handleKeyDown}
      role="slider"
      tabIndex={0}
      aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
      aria-valuemin={MIN}
      aria-valuemax={MAX}
      aria-valuenow={Math.round(position)}
      aria-valuetext={`${Math.round(position)}% ${beforeLabel}`}
    >
      <Image
        src={afterSrc}
        alt={afterAlt}
        fill
        sizes={imageSizes}
        unoptimized={isRemoteImageUrl(imageSrc(afterSrc))}
        className={imageClassName}
        draggable={false}
      />

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          sizes={imageSizes}
          unoptimized={isRemoteImageUrl(imageSrc(beforeSrc))}
          className={imageClassName}
          draggable={false}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white shadow-solution-card"
        style={{ left: `${position}%` }}
        aria-hidden
      />

      <div
        className="pointer-events-none absolute top-1/2 z-20 flex h-6.5 w-6.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-verified-dark border-2 border-white shadow-md"
        style={{ left: `${position}%` }}
        aria-hidden
      >
        <Image src={mLogo} alt="" width={16} height={16} className="w-4 h-4 object-contain brightness-0 invert" />
      </div>

      {/* Each label lives in its own half: it is cut off with the image as the divider moves, and fades
          out once that side is mostly hidden, so a label never sits on top of the other photo. */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)`, opacity: labelOpacity(position) }}
        aria-hidden
      >
        <span className="absolute left-2.5 top-2.5 rounded-md bg-black/55 px-2 py-0.5 text-[13px] font-semibold text-white shadow-sm">
          {beforeLabel.replace(/^✓\s*/, '')}
        </span>
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{ clipPath: `inset(0 0 0 ${position}%)`, opacity: labelOpacity(100 - position) }}
        aria-hidden
      >
        <span className="absolute right-2.5 top-2.5 rounded-md bg-verified-text px-2 py-0.5 text-[13px] font-semibold text-white shadow-sm">
          ✓ {afterLabel.replace(/^✓\s*/, '')}
        </span>
      </div>
    </div>
  )
}
