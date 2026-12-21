'use client'

import { Section, SectionHeader, compactAccentLine } from '@/components'

/** About: the line the whole page stands on, as a dark band so it is not missed. */
const WomenWhoCook = () => (
  <Section id="women-who-cook" aria-labelledby="women-who-cook-heading" className="bg-mb-ink-panel">
    <SectionHeader
      id="women-who-cook-heading"
      align="center"
      eyebrow="The people who cook"
      gradient="white"
      accent="text-yellow"
      marginBottom="mb-0"
      classNames={{ eyebrow: '!text-white/80', header: 'text-balance', description: 'text-pretty !text-white/85 sm:text-[18px]' }}
      description="Every meal is cooked by a real home chef, in their own kitchen, from their own recipes. They are the reason Mother Bhojan exists."
      lines={[
        { text: 'The heart of Mother Bhojan isn’t us.' },
        compactAccentLine({ text: '', accent: 'It’s them.' }),
      ]}
    />
  </Section>
)

export default WomenWhoCook
