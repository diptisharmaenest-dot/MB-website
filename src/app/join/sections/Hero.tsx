'use client'

import { DISPLAY_HEADER_CLASS_PARTNERS_HERO, Section, SectionHeader, compactAccentLine } from '@/components'
import { JOIN_CONTENT_WIDTH } from './constants'

const JoinHero = () => {
  return (
    <Section flushTop flushBottom className="bg-paper" innerClassName="!pt-28 !pb-10 md:!pt-36 md:!pb-14">
      <div className={`mx-auto ${JOIN_CONTENT_WIDTH} text-center`}>
        <SectionHeader
          as="h1"
          align="center"
          eyebrow="For home chefs"
          gradient="ink"
          animated={false}
          marginBottom="mb-0"
          className={DISPLAY_HEADER_CLASS_PARTNERS_HERO}
          classNames={{ eyebrow: 'text-verified-text', description: 'text-balance sm:text-[18px]' }}
          description="Complete a short form, and a Community Manager will call you within 24 hours."
          lines={[{ text: 'Open your kitchen,' }, compactAccentLine({ text: '', accent: 'in your name.' })]}
        />
      </div>
    </Section>
  )
}

export default JoinHero
