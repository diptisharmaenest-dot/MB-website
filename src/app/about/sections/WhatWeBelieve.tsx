'use client'

import { FiHeart, FiHome, FiUserCheck } from 'react-icons/fi'
import { motion } from 'framer-motion'
import {
  CARD_GRID_GAP,
  CARD_PADDING,
  CARD_TITLE_TO_BODY_GAP,
  FEATURE_CARD,
  RADIUS_DEFAULT,
  Section,
  SectionHeader,
  compactAccentLine,
} from '@/components'

const BELIEFS = [
  {
    id: 'store',
    title: 'Every kitchen checked',
    body: 'Our team visits every home kitchen in person and checks its hygiene before it opens on Mother Bhojan.',
    icon: FiHome,
  },
  {
    id: 'name',
    title: 'You know who cooks',
    body: 'Every meal comes from a named home chef, never an anonymous cloud kitchen. You can see who is cooking before you order.',
    icon: FiUserCheck,
  },
  {
    id: 'promise',
    title: 'We make it right',
    body: 'If something is wrong with an order, tell us. A member of our team will resolve it quickly and fairly.',
    icon: FiHeart,
  },
] as const

const WhatWeBelieve = () => {
  return (
    <Section
      id="what-we-believe"
      aria-labelledby="what-we-believe-heading"
      className="bg-paper"
    >
      <SectionHeader
        id="what-we-believe-heading"
        align="left"
        eyebrow="Our promise"
        description="They do the cooking. This is our part."
        gradient="ink"
        animated={true}
        marginBottom="mb-10 sm:mb-12 lg:mb-14"
        classNames={{
          eyebrow: 'text-verified-text',
          description: 'sm:text-[18px]',
          line: 'flex flex-wrap items-baseline gap-x-2.5',
        }}
        lines={[
          compactAccentLine({
            text: 'What we',
            accent: 'promise you.',
          }),
        ]}
      />

      <div className={`grid grid-cols-1 min-[768px]:grid-cols-3 ${CARD_GRID_GAP}`}>
        {BELIEFS.map((belief, idx) => {
          const Icon = belief.icon
          return (
            <motion.article
              key={belief.id}
              initial={{ opacity: 0, scale: 0.91, y: 35 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.14,
                type: 'spring',
                stiffness: 110,
                damping: 14,
              }}
              className={`${FEATURE_CARD} border border-border-card ${CARD_PADDING} transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-verified/50 group max-[767px]:flex max-[767px]:gap-4`}
            >
              <motion.div
                initial={{ scale: 0.6, rotate: -10 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.14 + 0.2,
                  type: 'spring',
                  stiffness: 200,
                }}
                className={`flex h-12 w-12 shrink-0 items-center min-[768px]:mb-s5 justify-center ${RADIUS_DEFAULT} bg-verified/15 text-verified-text transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}
              >
                <Icon className="h-6 w-6" strokeWidth={2} aria-hidden />
              </motion.div>
              <div className="min-w-0">
                <h3 className="text-h3 text-ink">{belief.title}</h3>
                <p className={`body-copy ${CARD_TITLE_TO_BODY_GAP} text-pretty !text-ink/75`}>{belief.body}</p>
              </div>
            </motion.article>
          )
        })}
      </div>
    </Section>
  )
}

export default WhatWeBelieve
