'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import type { IconType } from 'react-icons'
import { LuCalendarCheck, LuPhoneCall, LuSmartphone, LuSprout } from 'react-icons/lu'
import { OpenKitchenButton, RADIUS_PANEL, Section, SectionHeader, compactAccentLine } from '@/components'
import communityManager from '@/assets/images/team/community-manager.jpg'
import { EASE } from '@/shared/lib/motion'
import MLogoIcon from '@/shared/components/ui/MLogoIcon'

const NAME = 'Arkeet'

/** What the Community Manager does for each home chef, in order. */
const STEPS: { icon: IconType; title: string; body: string }[] = [
  { icon: LuPhoneCall, title: 'Calls you back', body: 'Within 24 hours, to learn about you and your cooking.' },
  { icon: LuCalendarCheck, title: 'Books your kitchen visit', body: 'At a time that suits you, and attends on the day.' },
  { icon: LuSmartphone, title: 'Sets up your store', body: 'Together with you, on your own phone.' },
  { icon: LuSprout, title: 'Stays with you', body: 'Any questions later? You speak to the same person.' },
]

/** About: the Community Manager — the person every home chef deals with. */
const CommunityManager = () => (
  <Section id="community-manager" aria-labelledby="community-manager-heading" className="bg-paper">
    <div className={`relative overflow-hidden ${RADIUS_PANEL} border border-border-card bg-white px-5 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14`}>
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(rgba(42,31,24,0.10)_1px,transparent_1.2px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_left,black_20%,transparent_70%)]"
      />
      <div aria-hidden className="absolute -left-16 top-10 h-64 w-64 rounded-full bg-yellow/25 blur-3xl" />
      <div aria-hidden className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-verified/20 blur-3xl" />

      <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        {/* Portrait */}
        <motion.figure
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative mx-auto mt-3 w-full max-w-[240px] sm:mt-0 sm:max-w-[340px]"
        >
          <div aria-hidden className="absolute -inset-3 rounded-full border-2 border-dashed border-partner/35" />
          <div className="relative aspect-square overflow-hidden rounded-full bg-surface shadow-[0_28px_60px_-24px_rgba(42,31,24,0.55)] ring-[6px] ring-white">
            <Image
              src={communityManager}
              alt={`${NAME}, Community Manager at Mother Bhojan`}
              fill
              sizes="(min-width: 640px) 340px, 240px"
              className="scale-[1.03] object-cover"
            />
          </div>
          <figcaption className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-partner px-5 py-2 text-center shadow-[0_12px_24px_-10px_rgba(219,26,26,0.6)]">
            <span className="block font-jakarta text-[15px] font-bold leading-tight text-white">{NAME}</span>
            <span className="block text-[13px] font-semibold text-white">Community Manager</span>
          </figcaption>
        </motion.figure>

        {/* Story */}
        <div className="min-w-0">
          <SectionHeader
            id="community-manager-heading"
            align="left"
            eyebrow="For home chefs"
            gradient="ink"
            marginBottom="mb-8"
            classNames={{ eyebrow: 'text-verified-text', description: '!max-w-[560px] text-balance' }}
            description="Every home chef has one dedicated contact, from the first call to long after the kitchen opens."
            lines={[compactAccentLine({ text: `Meet ${NAME},`, accent: 'your Community Manager.' })]}
          />

          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:max-xl:grid-cols-1">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: EASE }}
                className="flex gap-4 rounded-[16px] bg-paper p-4 ring-1 ring-border-card"
              >
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-verified-pill text-verified-dark">
                  <Icon className="h-5 w-5" aria-hidden />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-partner text-[13px] font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block text-[16px] font-bold leading-snug text-ink">{title}</span>
                  <span className="mt-0.5 block text-pretty text-[15px] leading-relaxed text-ink/75">{body}</span>
                </span>
              </motion.li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <OpenKitchenButton
              source="about-community-manager"
              variant="none"
              className="inline-flex h-[54px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-2xl border-2 border-verified-dark bg-white px-7 text-[16px] font-bold !text-ink transition-all hover:bg-verified-pill active:scale-95 sm:w-auto"
            >
              <MLogoIcon className="h-5 w-5" />
              Open your kitchen
            </OpenKitchenButton>
            <p className="whitespace-nowrap text-[15px] font-medium text-ink/75">It starts with one short form.</p>
          </div>
        </div>
      </div>
    </div>
  </Section>
)

export default CommunityManager
