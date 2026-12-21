'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import OpenKitchenButton from '@/shared/components/ui/OpenKitchenButton'
import { motion } from 'framer-motion'
import { LuChevronDown } from 'react-icons/lu'
import { EASE } from '@/shared/lib/motion'
import { DownloadAppButton, Section } from '@/components'
import { VERIFIED_TRUST_SECTION_PROPS } from '@/shared/data/verified-kitchen'
import { mbLogoRed } from '@/assets'
import { APP_CTA_LABEL } from '@/shared/data/app-download'
import MLogoIcon from '@/shared/components/ui/MLogoIcon'

/** Staggered fade-up for hero content. */
const rise = (i: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay: 0.1 + i * 0.1 },
})

/**
 * Full-width background video (public/videos/hero-food.mp4) under a dark brand-brown overlay,
 * so the logo and text lead, not the food. The poster is the video's first frame: it shows
 * while loading, and stays still for reduced-motion visitors.
 */
/** 1 = normal speed. 0.75 plays the hero video a quarter slower. */
const HERO_VIDEO_SPEED = 0.75

function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause()
      return
    }
    // Slower, calmer playback. Re-applied on play: some browsers reset the rate on loop/reload.
    const slow = () => {
      video.playbackRate = HERO_VIDEO_SPEED
    }
    slow()
    video.addEventListener('play', slow)
    return () => video.removeEventListener('play', slow)
  }, [])
  // The source is 720p, upscaled to fill the screen. Sharpen it with the SVG unsharp kernel below.
  // Safari renders SVG url() filters on <video> unreliably, so it only gets the contrast boost.
  const [sharpen, setSharpen] = useState(false)
  useEffect(() => {
    const ua = navigator.userAgent
    setSharpen(!(/Safari/.test(ua) && !/Chrome|Chromium|CriOS|Edg|Android/.test(ua)))
  }, [])
  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
        <filter id="hero-video-sharpen" colorInterpolationFilters="sRGB">
          <feConvolveMatrix order="3" preserveAlpha="true" kernelMatrix="0 -0.35 0 -0.35 2.4 -0.35 0 -0.35 0" />
        </filter>
      </svg>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          filter: `${sharpen ? 'url(#hero-video-sharpen) ' : ''}contrast(1.08) saturate(1.1)`,
        }}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/videos/hero-food-poster.jpg"
        aria-hidden
      >
        <source src="/videos/hero-food.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/75 to-ink/70" aria-hidden />
    </>
  )
}

/** Hand-drawn yellow underline, drawn in after the headline appears. */
function HeroUnderline() {
  return (
    <svg
      className="absolute -bottom-2 left-0 h-2.5 w-full text-yellow sm:-bottom-3 sm:h-3.5"
      viewBox="0 0 200 12"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden
    >
      <motion.path
        d="M3 8 C 50 2, 120 2, 197 7"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.9 }}
      />
    </svg>
  )
}

/** Centred hero on a food video: one clear promise, two paths (order / cook). */
const Hero = () => {
  return (
    <Section
      id="hero"
      aria-labelledby="hero-heading"
      flushTop
      flushBottom
      className="relative overflow-hidden bg-ink"
      innerClassName="relative z-10 flex min-h-svh flex-col items-center justify-between pb-5 pt-24 md:pt-28"
      decorations={<HeroVideo />}
      {...VERIFIED_TRUST_SECTION_PROPS}
    >
      <div className="my-auto flex w-full flex-col items-center text-center">
        <motion.div {...rise(0)}>
          {/* Brand logo; the header only appears after this section. */}
          <Image
            src={mbLogoRed}
            alt="Mother Bhojan"
            priority
            className="h-auto w-[270px] sm:w-[340px] lg:w-[400px]"
          />
        </motion.div>

        <motion.h1
          {...rise(1)}
          id="hero-heading"
          className="mt-5 text-balance text-[1.85rem] min-[390px]:text-[1.95rem] font-semibold leading-[1.08] tracking-[-1.5px] text-white sm:text-[2.75rem] lg:text-[54px]"
        >
          Real home cooking,{' '}
          <span className="block text-yellow">
            from a kitchen{' '}
            <span className="relative inline-block">
              near you.
              <HeroUnderline />
            </span>
          </span>
        </motion.h1>

        <motion.p
          {...rise(2)}
          className="mt-6 max-w-[580px] text-[16px] leading-[1.5] text-white/90 sm:text-[18px]"
        >
          Fresh, home-cooked meals from verified home chefs, delivered warm across Mohali.
        </motion.p>

        <motion.div {...rise(3)} className="mt-8 w-full">
          <div className="mx-auto flex w-full max-w-[340px] flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <DownloadAppButton
              source="home-hero"
              openLabel="Order now"
              variant="customer"
              size="lg"
              className="justify-center !rounded-2xl py-4 text-[18px] shadow-[0_18px_36px_-14px_rgba(219,26,26,0.6)] sm:min-w-[220px]"
            >
              {APP_CTA_LABEL}
            </DownloadAppButton>
            <OpenKitchenButton
              source="home-hero-kitchen"
              variant="none"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-verified bg-white px-7 py-[14px] text-[18px] font-bold text-ink transition hover:-translate-y-0.5 hover:bg-verified-pill sm:min-w-[220px]"
            >
              <MLogoIcon className="h-5 w-5" />
              Open your kitchen
            </OpenKitchenButton>
          </div>
        </motion.div>
      </div>

      <motion.a
        {...rise(4)}
        href="#how-it-works"
        className="mt-8 inline-flex px-4 py-2.5 text-[16px] font-bold !text-white transition-opacity hover:opacity-80"
      >
        <span className="inline-flex items-center gap-1.5 motion-safe:animate-bounce motion-safe:[animation-duration:1.6s]">
          Scroll down
          <LuChevronDown className="h-5 w-5" strokeWidth={3} aria-hidden />
        </span>
      </motion.a>
    </Section>
  )
}

export default Hero
