'use client'

import Image from 'next/image'
import { DISPLAY_HEADER_CLASS_ABOUT_HERO, Section, SectionHeader, compactAccentLine } from '@/components'
import { amarJyoti } from '@/assets/images'

/**
 * About: why we started, told by the founder, with the founder's photo beside it.
 * Full screen height (min-h-svh), the same as the Home hero; content centred vertically.
 */
const AboutHero = () => (
  <Section
    id="about-hero"
    aria-labelledby="about-hero-heading"
    flushTop
    flushBottom
    className="bg-paper"
    innerClassName="flex min-h-svh flex-col justify-center pb-12 pt-28 md:pt-32"
  >
    <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      <div className="min-w-0">
        <SectionHeader
          id="about-hero-heading"
          as="h1"
          align="left"
          eyebrow="From the founder"
          gradient="ink"
          animated={false}
          marginBottom="mb-0"
          className={`${DISPLAY_HEADER_CLASS_ABOUT_HERO} lg:max-xl:[&_span]:!text-[40px]`}
          classNames={{ eyebrow: 'text-verified-text' }}
          lines={[{ text: 'Home food deserved' }, compactAccentLine({ text: '', accent: 'a name.' })]}
        />

        <p className="mt-5 max-w-[520px] text-balance text-[18px] leading-relaxed text-ink/85 lg:text-[20px]">
          Some of the best meals in every neighbourhood come from home kitchens that few people know about. Mother Bhojan gives these chefs a name and a place to be found.
        </p>

        <div className="mt-8 border-l-[3px] border-partner pl-4">
          <p className="font-hand text-[26px] leading-snug text-ink">Amar Jyoti Chawla</p>
          <p className="mt-0.5 text-[15px] font-semibold text-ink">Founder, Mother Bhojan</p>
          <p className="mt-1 text-pretty text-[15px] leading-relaxed text-ink/70">
            Leads our kitchen checks and hygiene standards.
          </p>
        </div>
      </div>

      <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] bg-surface shadow-[0_28px_56px_-30px_rgba(42,31,24,0.55)]">
        <Image
          src={amarJyoti}
          alt="Amar Jyoti Chawla, Founder of Mother Bhojan"
          fill
          sizes="(min-width: 1024px) 600px, 100vw"
          className="object-cover object-[center_30%]"
          priority
        />
      </div>
    </div>
  </Section>
)

export default AboutHero
