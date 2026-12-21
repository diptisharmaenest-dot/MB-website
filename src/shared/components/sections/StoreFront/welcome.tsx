'use client'

import Image, { type StaticImageData } from 'next/image'
import { motion } from 'framer-motion'
import { LuChefHat, LuLeaf, LuMapPin, LuStore } from 'react-icons/lu'
import { MdVerified } from 'react-icons/md'

/**
 * Welcome card for a cook's store — kitchen-app colours (olive green + cream,
 * red accent). Used by the example store on both store versions.
 */
export function StoreWelcome({
  cookName,
  avatar,
  city,
  storeName,
  sample = false,
}: {
  cookName: string
  /** Store name — used as the title when the cook's own name isn't known. */
  storeName?: string
  avatar?: string | StaticImageData | null
  city: string
  /** Sample store: show a "Sample store" tag instead of the verified badge. */
  sample?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative mb-6 overflow-hidden rounded-[22px] bg-gradient-to-br from-verified-text to-[#4d6528] px-5 py-4 text-white shadow-[0_18px_40px_-26px_rgba(85,112,44,0.9)] sm:px-7 sm:py-5"
    >
      {/* soft cream glow + leaf motif */}
      <span aria-hidden className="absolute -left-10 -top-16 h-44 w-44 rounded-full bg-paper/15 blur-2xl" />
      <LuLeaf aria-hidden className="absolute -right-4 -bottom-6 h-32 w-32 rotate-12 text-white/10" strokeWidth={1.2} />

      <div className="relative flex items-center gap-4 sm:gap-5">
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-paper ring-4 ring-white/25 sm:h-16 sm:w-16">
          {avatar ? (
            <Image src={avatar} alt="" fill sizes="64px" className="object-cover" unoptimized={typeof avatar === 'string'} />
          ) : (
            <LuChefHat className="h-7 w-7 text-verified-text" aria-hidden />
          )}
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-white/80">
            {sample ? <span className="md:hidden">Sample store</span> : null}
            <span className={sample ? 'max-md:hidden' : undefined}>Welcome</span>
          </p>
          <p className="font-hand text-[24px] leading-[1.3] sm:text-[32px]">{storeName ? `Welcome to ${storeName}` : `Welcome to ${cookName}’s kitchen`}</p>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-white/85 sm:text-[14px]">
            <span>Every order is freshly cooked in a home kitchen</span>
            <span className="inline-flex items-center gap-1">
              <LuMapPin className="h-3.5 w-3.5" aria-hidden /> {city}
            </span>
          </p>
        </div>

        <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[14px] font-semibold text-verified-text shadow-sm md:inline-flex">
          {sample ? (
            <>
              <LuStore className="h-4 w-4 text-verified" aria-hidden /> Sample store
            </>
          ) : (
            <>
              <MdVerified className="h-4 w-4 text-verified" aria-hidden /> Verified home kitchen
            </>
          )}
        </span>
      </div>
    </motion.div>
  )
}
