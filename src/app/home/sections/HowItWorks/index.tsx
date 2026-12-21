'use client'

import { useState } from 'react'
import OpenKitchenButton from '@/shared/components/ui/OpenKitchenButton'
import clsx from 'clsx'
import { motion } from 'framer-motion'
import {
  compactAccentLine,
  DownloadAppButton,
  HEADER_TO_SUBROW_GAP,
  Section,
  SectionHeader,
} from '@/components'
import { EASE } from '@/shared/lib/motion'
import {
  FAMILY_JOURNEY,
  KITCHEN_JOURNEY,
  type HowItWorksJourney,
  type HowItWorksStep,
} from '@/app/home/data/how-it-works'
import { APP_CTA_LABEL } from '@/shared/data/app-download'
import MLogoIcon from '@/shared/components/ui/MLogoIcon'

/**
 * "How Mother Bhojan works" — both journeys side by side (families left,
 * home chefs right) on a centre spine, with numbered step badges that
 * alternate green and red. Phones show one journey at a time via the switch.
 */

type JourneyId = HowItWorksJourney['id']
const JOURNEYS: Record<JourneyId, HowItWorksJourney> = { family: FAMILY_JOURNEY, kitchen: KITCHEN_JOURNEY }
const ORDER: JourneyId[] = ['family', 'kitchen']

/** Step badges alternate brand green and brand red, like a printed guide. */
const TONES = [
  { circle: 'bg-gradient-to-br from-verified to-verified-dark', line: 'bg-verified' },
  { circle: 'bg-gradient-to-br from-customer to-partner', line: 'bg-partner' },
] as const
const toneFor = (i: number) => TONES[i % 2]

const SWITCH_TONE: Record<JourneyId, string> = {
  family: 'bg-gradient-to-br from-customer to-partner',
  kitchen: 'bg-gradient-to-br from-verified to-verified-dark',
}

/* ------------------------------ Switch (phones) ------------------------------ */
function JourneySwitch({ value, onChange }: { value: JourneyId; onChange: (id: JourneyId) => void }) {
  return (
    <div
      role="tablist"
      aria-label="Choose a journey"
      className="mx-auto flex w-full max-w-[520px] rounded-full border border-border-subtle bg-surface p-1.5 shadow-[inset_0_1px_2px_rgba(42,31,24,0.06)]"
    >
      {ORDER.map((id) => {
        const selected = value === id
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(id)}
            onKeyDown={(e) => {
              // Standard tabs: Left/Right (and Home/End) move between the two journeys.
              const i = ORDER.indexOf(id)
              const nextIndex =
                e.key === 'ArrowRight' ? (i + 1) % ORDER.length
                : e.key === 'ArrowLeft' ? (i - 1 + ORDER.length) % ORDER.length
                : e.key === 'Home' ? 0
                : e.key === 'End' ? ORDER.length - 1
                : -1
              if (nextIndex < 0) return
              e.preventDefault()
              onChange(ORDER[nextIndex])
              const buttons = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
              buttons?.[nextIndex]?.focus()
            }}
            className={clsx(
              'relative flex-1 cursor-pointer rounded-full px-3 py-3 text-[14px] font-semibold transition-colors sm:text-[15px]',
              selected ? 'text-white' : 'text-ink/70 hover:text-ink',
            )}
          >
            {selected ? (
              <motion.span
                layoutId="hiw-switch-pill"
                className={clsx('absolute inset-0 rounded-full shadow-[0_8px_18px_-8px_rgba(42,31,24,0.45)]', SWITCH_TONE[id])}
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              />
            ) : null}
            <span className="relative">{JOURNEYS[id].tabShort}</span>
          </button>
        )
      })}
    </div>
  )
}

/* ------------------------------ Step text --------------------------- */
function Body({ step }: { step: HowItWorksStep }) {
  const { body, highlight } = step
  const at = highlight ? body.indexOf(highlight) : -1
  if (!highlight || at < 0) return <>{body}</>
  return (
    <>
      {body.slice(0, at)}
      <strong className="font-semibold text-partner">{highlight}</strong>
      {body.slice(at + highlight.length)}
    </>
  )
}

/** `heading={false}` on the phone copy: the desktop copy already marks each step title as a heading. */
function StepText({ step, align = 'left', heading = true }: { step: HowItWorksStep; align?: 'left' | 'right'; heading?: boolean }) {
  const Title = heading ? 'h3' : 'p'
  return (
    <div className={clsx('min-w-0', align === 'right' && 'text-right')}>
      <Title className="font-jakarta text-[20px] font-bold leading-snug tracking-tight text-ink sm:text-[22px]">{step.title}</Title>
      <p className={clsx('mt-2 max-w-[400px] text-[15px] leading-[1.6] text-ink/75', align === 'right' && 'ml-auto')}>
        <Body step={step} />
      </p>
    </div>
  )
}

/* --------------------------- Step marker --------------------------- */
function StepMarker({ index, size = 84 }: { index: number; size?: number }) {
  const big = size > 60
  return (
    <span
      aria-hidden
      className={clsx(
        'relative z-10 flex shrink-0 flex-col items-center justify-center rounded-full text-white ring-[6px] ring-white shadow-[0_14px_28px_-14px_rgba(42,31,24,0.6)]',
        toneFor(index).circle,
      )}
      style={{ width: size, height: size }}
    >
      <span className={clsx('font-hand leading-none', big ? 'mb-1 text-[15px]' : 'mb-0.5 text-[13px]')}>step</span>
      <span className={clsx('font-extrabold leading-none', big ? 'text-[26px]' : 'text-[18px]')}>{index + 1}</span>
    </span>
  )
}

function ColumnTitle({ id, align }: { id: JourneyId; align: 'left' | 'right' }) {
  return (
    <div className={align === 'right' ? 'text-right' : 'text-left'}>
      <span className="block text-[14px] font-semibold uppercase tracking-[0.2em] text-ink/70">How to</span>
      <span className="mt-1 block font-hand text-[32px] leading-tight text-ink sm:text-[36px]">{JOURNEYS[id].title}</span>
    </div>
  )
}

/* ------------------- Desktop: side by side on a spine ---------------- */
const COLS = 'grid grid-cols-[minmax(0,1fr)_200px_minmax(0,1fr)] items-center'

function ParallelSteps() {
  return (
    <div className="relative mx-auto mt-4 hidden max-w-[1080px] lg:block">
      {/* Centre spine with end dots */}
      <span aria-hidden className="absolute bottom-0 left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full bg-ink/10">
        <span className="absolute -top-1.5 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-verified" />
        <span className="absolute -bottom-1.5 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-verified" />
      </span>

      <div className={clsx(COLS, 'pb-14 pt-8')}>
        <ColumnTitle id="family" align="left" />
        <span />
        <ColumnTitle id="kitchen" align="right" />
      </div>

      <ol className="space-y-16 pb-10">
        {FAMILY_JOURNEY.steps.map((s, i) => {
          const line = toneFor(i).line
          return (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: EASE }}
              className={COLS}
            >
              <StepText step={s} align="left" />
              {/* Badge with offset connector lines, as in a printed step guide */}
              <div className="relative flex items-center justify-center">
                <span aria-hidden className={clsx('absolute left-0 top-[30%] h-[2px] w-1/2', line)} />
                <span aria-hidden className={clsx('absolute right-0 top-[70%] h-[2px] w-1/2', line)} />
                <StepMarker index={i} />
              </div>
              <StepText step={KITCHEN_JOURNEY.steps[i]} align="right" />
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}

/* ------------------ Phones/tablets: one journey at a time ------------ */
function SingleJourney({ focus }: { focus: JourneyId }) {
  return (
    <div className="relative mx-auto mt-10 max-w-[620px] lg:hidden">
      <span aria-hidden className="absolute bottom-8 left-[29px] top-8 w-[3px] rounded-full bg-ink/10" />
      <ol className="space-y-9">
        {JOURNEYS[focus].steps.map((s, i) => (
          <li key={s.title} className="relative flex items-start gap-5">
            <StepMarker index={i} size={60} />
            <div className="pt-2">
              <StepText step={s} heading={false} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ------------------------------ Section ---------------------------- */
export default function HowItWorks() {
  const [focus, setFocus] = useState<JourneyId>('family')

  return (
    <Section id="how-it-works" className="scroll-mt-8 bg-paper" aria-labelledby="how-it-works-heading">
      <SectionHeader
        eyebrow="For families and home chefs"
        id="how-it-works-heading"
        align="center"
        marginBottom={HEADER_TO_SUBROW_GAP}
        classNames={{ eyebrow: 'text-verified-text', line: 'flex flex-wrap items-baseline gap-x-2.5' }}
        gradient="ink"
        lines={[compactAccentLine({ text: 'How Mother Bhojan', accent: 'works.' })]}
      />

      <ParallelSteps />

      <div className="lg:hidden">
        <JourneySwitch value={focus} onChange={setFocus} />
        <SingleJourney key={focus} focus={focus} />

        {/* Phones only: one button for the chosen journey. On desktop the pinned header has both. */}
        <div className="mt-10 flex justify-center">
          {focus === 'family' ? (
            <DownloadAppButton source="home-how-it-works" openLabel="Order now" variant="customer" className="h-[54px] w-full px-8 text-[16px] sm:w-auto">
              {APP_CTA_LABEL}
            </DownloadAppButton>
          ) : (
            <OpenKitchenButton
              source="home-how-it-works-kitchen"
              variant="none"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 h-[54px] rounded-2xl sm:w-auto border-2 border-verified-dark bg-white px-7 text-[16px] font-bold !text-ink transition hover:-translate-y-0.5 hover:bg-verified-pill"
            >
              <MLogoIcon className="h-5 w-5" />
              Open your kitchen
            </OpenKitchenButton>
          )}
        </div>
      </div>
    </Section>
  )
}
