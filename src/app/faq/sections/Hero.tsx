'use client'

import {
  DISPLAY_HEADER_CLASS_ABOUT_HERO,
  HEADER_TO_COPY_GAP,
  PROSE_MAX_WIDTH,
  Section,
  SectionHeader,
  compactAccentLine,
} from '@/components'

const FaqHero = () => {
  return (
    <Section
      id="faq-hero"
      aria-labelledby="faq-hero-heading"
      flushTop
      flushBottom
      className="bg-paper"
      innerClassName="!pt-28 md:!pt-36"
    >
      <div className="max-w-3xl">
        <SectionHeader
          id="faq-hero-heading"
          as="h1"
          align="left"
          eyebrow="Got questions"
          gradient="ink"
          animated={false}
          marginBottom="mb-0"
          className={DISPLAY_HEADER_CLASS_ABOUT_HERO}
          classNames={{ eyebrow: 'text-verified-text', line: 'flex flex-wrap items-baseline gap-x-2.5' }}
          lines={[
            { text: 'Answers for' },
            compactAccentLine({
              text: 'families and',
              accent: 'home chefs.',
            }),
          ]}
        />

        <p
          className={`body-copy ${HEADER_TO_COPY_GAP} ${PROSE_MAX_WIDTH} !mx-0 !text-ink/80`}
        >
          The questions we hear most, about ordering food and cooking from home.
        </p>
      </div>
    </Section>
  )
}

export default FaqHero
