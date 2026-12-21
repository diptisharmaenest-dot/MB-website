'use client'

import { useEffect, useRef, useState } from 'react'
import Image, { type StaticImageData } from 'next/image'
import clsx from 'clsx'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import type { IconType } from 'react-icons'
import { LuLeaf, LuShieldCheck, LuShoppingBag, LuSoup, LuWheat } from 'react-icons/lu'
import { RADIUS_CARD, Section, SectionHeader, compactAccentLine } from '@/components'
import paperBag from '@/assets/images/packaging/paper-bag.jpg'
import safetySeal from '@/assets/images/packaging/safety-seal.jpg'
import mealContainers from '@/assets/images/packaging/meal-containers.jpg'
import butterPaper from '@/assets/images/packaging/butter-paper.jpg'

/**
 * Approved items from the Community Manager's branding sheet (Dec 2026).
 * `tag` is the item's main point in a few words.
 * `biodegradable` shows the badge: set it only where the supplier has confirmed the whole item.
 */
const ITEMS: { key: string; icon: IconType; title: string; tag: string; body: string; image: StaticImageData; alt: string; biodegradable?: boolean }[] = [
  {
    key: 'bag',
    icon: LuShoppingBag,
    title: 'Paper carry bag',
    tag: 'No plastic bag',
    body: 'A kraft paper bag with the Mother Bhojan name on it, in place of a plastic one.',
    image: paperBag,
    alt: 'Kraft paper carry bags printed with the Mother Bhojan logo',
    biodegradable: true,
  },
  {
    key: 'seal',
    icon: LuShieldCheck,
    title: 'Safety seal',
    tag: 'Don’t accept if broken',
    body: 'The bag is closed with a Mother Bhojan safety seal. If the seal is broken, don’t accept the order.',
    image: safetySeal,
    alt: 'A paper bag closed with a red Mother Bhojan safety seal sticker',
  },
  {
    key: 'containers',
    icon: LuSoup,
    title: 'Labelled meal containers',
    tag: 'Closes tight',
    body: 'Containers close tight and carry the Mother Bhojan label, so food arrives warm, unspilled and easy to recognise.',
    image: mealContainers,
    alt: 'Mother Bhojan labelled containers: a salad bowl, a closed meal box, a hot drink cup, a burger in a kraft tray, a sauce cup and a fruit bowl',
  },
  {
    key: 'butter-paper',
    icon: LuWheat,
    title: 'Butter paper for Bread',
    tag: 'Soft bread',
    body: 'Rotis, parathas, naan and other breads are wrapped in printed butter paper, so they stay soft on the way to you.',
    image: butterPaper,
    alt: 'A paratha wrapped in white butter paper printed with the Mother Bhojan logo',
    biodegradable: true,
  },
]

const AUTO_MS = 5000

/**
 * Home: packaging promise. Interactive — pick an item on the right (or let it
 * auto-play) and the picture on the left changes. Each item
 * carries a yellow tag with its main point. Auto-play pauses on hover / focus and with reduced motion.
 */
const BiodegradablePackaging = () => {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  // Auto-play only while the section is on screen, so visitors always start at the first item.
  const inView = useInView(gridRef, { amount: 0.4 })
  const autoPlay = inView && !paused && !reduceMotion

  useEffect(() => {
    if (!autoPlay) return
    const t = window.setTimeout(() => setActive((i) => (i + 1) % ITEMS.length), AUTO_MS)
    return () => window.clearTimeout(t)
  }, [active, autoPlay])

  const item = ITEMS[active]

  return (
    <Section id="packaging" aria-labelledby="packaging-heading" className="bg-paper">
      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-3 md:grid-cols-2 md:grid-rows-[auto_auto] md:gap-x-10 lg:gap-x-14 md:gap-y-0"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className={clsx(
            'relative aspect-square max-h-[480px] w-full overflow-hidden border border-border-card bg-surface shadow-[0_24px_50px_-28px_rgba(42,31,24,0.45)] md:col-start-1 md:row-span-2 md:row-start-1 md:aspect-auto md:h-full md:max-h-none',
            RADIUS_CARD,
          )}
        >
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={item.key}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 42vw, 90vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          {item.biodegradable ? (
            <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[13px] font-bold text-verified-text shadow-sm">
              <LuLeaf className="h-3.5 w-3.5" aria-hidden />
              Biodegradable
            </span>
          ) : null}
        </div>

        <div className="order-first min-w-0 md:order-none md:col-start-2 md:row-start-1">
          <SectionHeader
            id="packaging-heading"
            align="left"
            eyebrow="Packaging"
            gradient="ink"
            classNames={{ eyebrow: 'text-verified-text', description: 'text-balance' }}
            marginBottom="mb-8"
            description="Every meal travels in Mother Bhojan packaging and is sealed before it leaves the kitchen."
            lines={[compactAccentLine({ text: 'Packed with care,', accent: 'kind to the earth.' })]}
          />
        </div>

        <div className="min-w-0 md:col-start-2 md:row-start-2">
          <ul className="flex flex-col gap-2.5" onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
            {ITEMS.map(({ key, icon: Icon, title, tag, body }, i) => {
              const on = i === active
              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className={clsx(
                      'relative flex w-full cursor-pointer items-start gap-4 overflow-hidden rounded-[14px] border px-4 py-3 text-left transition-colors duration-300',
                      !on && 'border-border-subtle bg-white hover:bg-surface/70',
                      on && 'border-verified-pill-border bg-verified-pill/60',
                    )}
                  >
                    <span
                      className={clsx(
                        'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300',
                        on ? 'bg-verified text-white' : 'bg-verified-pill text-verified-dark',
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex min-h-10 flex-col items-start justify-center gap-1.5 text-[16px] font-bold text-ink lg:flex-row lg:items-center lg:justify-between lg:gap-3">
                        {title}
                        <span
                          className={clsx(
                            'shrink-0 rounded-full px-3 py-1 text-[13px] font-bold transition-colors duration-300',
                            on ? 'bg-yellow text-ink' : 'bg-yellow/25 text-ink',
                          )}
                        >
                          {tag}
                        </span>
                      </span>
                      <span
                        className={clsx(
                          'grid transition-[grid-template-rows,opacity] duration-300',
                          on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                        )}
                      >
                        <span className="overflow-hidden">
                          <span className="block text-pretty pb-1 pt-2 text-[14.5px] leading-relaxed text-ink/75 lg:pt-0">{body}</span>
                        </span>
                      </span>
                    </span>
                    {/* Auto-play progress */}
                    {on && autoPlay ? (
                      <motion.span
                        key={`bar-${active}`}
                        aria-hidden
                        className="absolute bottom-0 left-0 h-[3px] bg-verified"
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: AUTO_MS / 1000, ease: 'linear' }}
                      />
                    ) : null}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export default BiodegradablePackaging
