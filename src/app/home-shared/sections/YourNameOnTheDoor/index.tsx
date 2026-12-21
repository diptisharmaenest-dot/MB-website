'use client'

import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'
import {
  compactAccentLine,
  OpenKitchenButton,
  RADIUS_CARD,
  RADIUS_PANEL,
  Section,
  SectionHeader,
} from '@/components'
import StorePreview from './StorePreview'
import ClassicPreview from './ClassicPreview'
import MLogoIcon from '@/shared/components/ui/MLogoIcon'

const SAMPLE_KITCHEN_NAME = "Kiran’s Kitchen"

/**
 * "Your kitchen, your name on the door" — heading, two actions (view the sample
 * kitchen's full store page, or apply) and a sample store preview.
 */
const YourNameOnTheDoor = ({
  exampleStoreHref,
  design = 'classic',
}: {
  exampleStoreHref?: string
  /** 'classic' = main Home (profile-left card); 'v2' = Home v2 (new store design). */
  design?: 'classic' | 'v2'
}) => {
  const displayName = SAMPLE_KITCHEN_NAME

  return (
    <Section
      id="your-name-on-the-door"
      aria-labelledby="your-name-on-the-door-heading"
      flushTop={design !== 'classic'}
      className={design === 'classic' ? 'bg-paper' : undefined}
    >
      <div
        className={`${RADIUS_PANEL} bg-mb-ink-panel px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-12 lg:py-14 xl:px-14 xl:py-16`}
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-14">
          <div className="min-w-0 lg:pr-2">
            <SectionHeader
              eyebrow="For home chefs"
              id="your-name-on-the-door-heading"
              align="left"
              gradient="whiteSoft"
              accent="text-yellow"
              marginBottom="mb-0"
              animated={false}
              classNames={{
                eyebrow: '!text-white/80',
                description: 'text-pretty !text-white/80',
                line: 'flex flex-wrap items-baseline gap-x-2.5',
              }}
              description="Every meal comes from a home chef with their own online store. Yours could be next: your name, your menu, your prices."
              lines={[
                { text: 'Your kitchen,' },
                compactAccentLine({
                  text: 'your name',
                  accent: 'on the door.',
                }),
              ]}
            />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {exampleStoreHref ? (
                <Link
                  href={exampleStoreHref}
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-white h-[54px] px-7 text-[16px] font-bold !text-ink shadow-[0_12px_28px_-14px_rgba(0,0,0,0.6)] transition hover:-translate-y-0.5 hover:bg-paper"
                >
                  View sample kitchen
                  <FiArrowUpRight
                    className="h-4 w-4 text-partner transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              ) : null}
              {/* Home: hidden on desktop, where the pinned header already shows this button. */}
              <OpenKitchenButton
                source="home-sample-kitchen"
                variant="none"
                className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-white/30 h-[54px] px-7 text-[16px] font-bold !text-white transition hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10 ${design === 'classic' ? 'lg:hidden' : ''}`}
              >
                <MLogoIcon className="h-[18px] w-[18px]" />
                Open your kitchen
              </OpenKitchenButton>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:ml-auto lg:max-w-[560px]">
          <span className="absolute -top-3 right-4 z-10 rounded-full bg-yellow px-3 py-1 font-jakarta text-[13px] font-bold uppercase tracking-[0.12em] text-ink shadow-md">
            Sample store
          </span>
          <div
            className={`mx-auto w-full max-w-[520px] overflow-hidden bg-white shadow-device-frame lg:mx-0 lg:ml-auto lg:max-w-[560px] border-1 border-partner ${RADIUS_CARD}`}
          >
            {design === 'v2' ? <StorePreview kitchenName={displayName} /> : <ClassicPreview kitchenName={displayName} />}
          </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default YourNameOnTheDoor
