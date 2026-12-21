'use client'

import { FiHome, FiShield, FiUserCheck } from 'react-icons/fi'
import { DISPLAY_HEADER_CLASS_ABOUT_HERO, Section, SectionHeader, compactAccentLine } from '@/components'

const TRUST = [
  { icon: FiShield, label: 'Every kitchen visited in person' },
  { icon: FiUserCheck, label: 'A real home chef behind every store' },
  { icon: FiHome, label: 'Cooked fresh in a real home kitchen' },
] as const

const StoreHeroSection = () => {
  return (
    <Section
      id="kitchens-hero"
      aria-labelledby="kitchens-hero-heading"
      flushTop
      className="relative overflow-hidden bg-paper"
      innerClassName="!pt-28 !pb-12 md:!pt-36 md:!pb-14"
    >
      <div className="relative max-w-3xl">
        <SectionHeader
          id="kitchens-hero-heading"
          as="h1"
          align="left"
          eyebrow="All kitchens"
          gradient="ink"
          animated={false}
          marginBottom="mb-0"
          className={DISPLAY_HEADER_CLASS_ABOUT_HERO}
          classNames={{ eyebrow: 'text-verified-text', line: 'flex flex-wrap items-baseline gap-x-2.5' }}
          lines={[{ text: 'Home kitchens' }, compactAccentLine({ text: 'cooking', accent: 'near you.' })]}
        />

        <p className="body-copy mt-5 max-w-2xl !text-ink/75">
          Each kitchen is a real home chef&apos;s own store, with their name, their menu and their prices.
          Find one you like, see what&apos;s cooking and order directly.
        </p>

        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
          {TRUST.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-[14px] font-semibold text-ink/75">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-verified-pill text-verified-text" aria-hidden>
                <Icon className="h-3.5 w-3.5" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export default StoreHeroSection
