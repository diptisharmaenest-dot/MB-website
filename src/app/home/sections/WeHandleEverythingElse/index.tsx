'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import clsx from 'clsx'
import { CARD_GRID_GAP, compactAccentLine, Section, SectionHeader } from '@/components'
import { EASE } from '@/shared/lib/motion'
import Image from 'next/image'
import {
  LuArrowDownLeft,
  LuBadgeCheck,
  LuCheck,
  LuCheckCheck,
  LuLandmark,
  LuMessageSquareHeart,
  LuStar,
} from 'react-icons/lu'
import { mLogo } from '@/assets'

import ImageCompareSlider from '@/shared/components/ui/ImageCompareSlider'
import { AI_PHOTO_COMPARE } from '../../data/ai-photo-compare'

/** Each picture shows one idea, at the same height so the four cards line up. */
function VisualStage({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-[212px] w-full flex-col justify-center rounded-2xl border border-verified-pill-border bg-verified-pill/60 p-3.5">
      {children}
    </div>
  )
}

const PAYOUT_WEEKS = ['This week', 'Last week', '2 weeks ago'] as const

/**
 * A bank-app style payout history: one credit every week, straight to the chef's own account.
 * No amounts on purpose: we never promise or invent earnings.
 */
function PaymentsVisual() {
  return (
    <VisualStage>
      <div className="overflow-hidden rounded-2xl bg-white shadow-surface-md">
        <div className="flex items-center gap-2.5 bg-mb-ink-panel px-3 py-2 text-white">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15">
            <LuLandmark className="h-4 w-4 text-yellow" aria-hidden />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[13px] font-bold">Weekly payouts</p>
            <p className="truncate text-[11px] text-white/70">To your bank · A/c ••4821</p>
          </div>
        </div>
        <ul className="divide-y divide-ink/8">
          {PAYOUT_WEEKS.map((week, i) => (
            <motion.li
              key={week}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: 0.2 + i * 0.18, duration: 0.4, ease: EASE }}
              className="flex items-center gap-2 px-3 py-1.5"
            >
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-verified-pill">
                <LuArrowDownLeft className="h-4 w-4 text-verified-text" strokeWidth={2.5} aria-hidden />
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[12.5px] font-semibold text-ink">{week}</span>
                <span className="block truncate text-[11px] text-ink/55">Bank transfer</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-[11.5px] font-bold text-verified-text">
                <LuCheck className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                Paid
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </VisualStage>
  )
}

function AiPhotoVisual() {
  return (
    <ImageCompareSlider
      beforeSrc={AI_PHOTO_COMPARE.original}
      afterSrc={AI_PHOTO_COMPARE.enhanced}
      beforeAlt={AI_PHOTO_COMPARE.originalAlt}
      afterAlt={AI_PHOTO_COMPARE.enhancedAlt}
      beforeLabel="Original"
      afterLabel="Enhanced"
      heightClassName="h-[212px]"
      imageSizes="(min-width: 1024px) 240px, (min-width: 640px) 45vw, 90vw"
      imageClassName="object-cover object-center"
    />
  )
}

/**
 * How a review reaches the chef in the app: stars, a short note and quick tags from a verified order.
 * An example of the format only: no customer names and no overall rating figures.
 */
function ReviewsVisual() {
  return (
    <VisualStage>
      <div className="rounded-2xl bg-white p-3 shadow-surface-md">
        <div className="flex items-center justify-between gap-2">
          <span className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0.25, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ delay: 0.25 + i * 0.1, type: 'spring', stiffness: 420, damping: 14 }}
              >
                <LuStar className="h-4 w-4 fill-yellow text-yellow" aria-hidden />
              </motion.span>
            ))}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-verified-text">
            <LuBadgeCheck className="h-3.5 w-3.5" aria-hidden />
            Verified
          </span>
        </div>
        <p className="mt-2 text-[13.5px] font-medium leading-snug text-ink">“Tasted just like home. Fresh and warm.”</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {['Homely taste', 'On time'].map((tag) => (
            <span key={tag} className="rounded-full bg-paper px-2.5 py-1 text-[11.5px] font-semibold text-ink/75 ring-1 ring-ink/8">
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 border-t border-ink/8 pt-2 text-[11px] text-ink/55">
          <LuMessageSquareHeart className="h-3.5 w-3.5 text-partner" aria-hidden />
          Shown on your kitchen page
        </p>
      </div>
    </VisualStage>
  )
}

/** A real chat with the Mother Bhojan team: a person answers, step by step. */
function SupportVisual() {
  return (
    <VisualStage>
      <div className="overflow-hidden rounded-2xl bg-white shadow-surface-md">
        <div className="flex items-center gap-2.5 border-b border-ink/8 px-3 py-2">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-verified">
            <Image src={mLogo} alt="" width={16} height={16} className="h-4 w-4" />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[13px] font-bold text-ink">Mother Bhojan team</p>
            <p className="text-[11px] text-ink/55">Real people, here to help</p>
          </div>
        </div>
        <div className="space-y-2 bg-paper/60 px-3 py-2.5">
          <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-sm bg-ink px-3 py-1.5 text-[13px] leading-snug text-white">
            How do I add a dish?
          </p>
          <div className="w-fit max-w-[92%] rounded-2xl rounded-bl-sm bg-white px-3 py-1.5 text-[13px] leading-snug text-ink ring-1 ring-ink/8">
            Sure! Tap <b>Menu → Add dish</b>. I’ll guide you.
            <LuCheckCheck className="ml-1 inline h-3.5 w-3.5 text-verified-text" aria-hidden />
          </div>
        </div>
      </div>
    </VisualStage>
  )
}

const FEATURES = [
  {
    id: 'payments',
    title: 'Weekly payments',
    description: 'Your earnings go straight into your bank account, every week.',
    Visual: PaymentsVisual,
  },
  {
    id: 'ai-photo',
    title: 'AI photo enhancer',
    description: 'Take a simple phone photo. We make your dish look its best.',
    Visual: AiPhotoVisual,
  },
  {
    id: 'reviews',
    title: 'Customer reviews',
    description: 'Kind words from families help more people find your kitchen.',
    Visual: ReviewsVisual,
  },
  {
    id: 'support',
    title: 'Real human support',
    description: 'From your first day to your hundredth order, we’re beside you.',
    Visual: SupportVisual,
  },
] as const

const WeHandleEverythingElse = () => {
  return (
    <Section id="we-handle-everything" aria-labelledby="we-handle-everything-heading" className="bg-paper">
      <SectionHeader
        id="we-handle-everything-heading"
        align="left"
        eyebrow="What we do for you"
        solid="ink"
        classNames={{ eyebrow: 'text-verified-text', description: 'sm:text-[18px]', line: 'flex flex-wrap items-baseline gap-x-2.5' }}
        description="Your kitchen, your menu. Our team behind you."
        marginBottom="mb-10 sm:mb-12 lg:mb-14"
        lines={[compactAccentLine({ text: 'You cook. We handle', accent: 'everything else.' })]}
      />

      <div className={clsx('grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4', CARD_GRID_GAP)}>
        {FEATURES.map(({ id, title, description, Visual }, index) => (
          <motion.article
            key={id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE, delay: index * 0.06 }}
            className="flex h-full flex-col justify-between gap-5 rounded-[24px] border border-border-card bg-white p-5 text-left shadow-[0_8px_28px_rgba(42,31,24,0.06)]"
          >
            <div>
              <h3 className="text-[20px] font-bold leading-tight text-ink sm:text-[22px]">{title}</h3>
              <p className="mt-2 text-pretty text-[16px] leading-[1.5] text-ink/75">{description}</p>
            </div>
            <Visual />
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

export default WeHandleEverythingElse
