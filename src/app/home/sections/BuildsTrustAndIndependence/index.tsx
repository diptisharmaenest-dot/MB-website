'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { DownloadAppButton, Section, SectionHeader } from '@/components'
import OpenKitchenButton from '@/shared/components/ui/OpenKitchenButton'
import { mbLogoRed } from '@/assets/images/logos'
import { EASE } from '@/shared/lib/motion'
import { APP_CTA_LABEL } from '@/shared/data/app-download'
import MLogoIcon from '@/shared/components/ui/MLogoIcon'

/** Both buttons share one size: full width on phones, side by side from `sm`. */
const CTA =
  'inline-flex h-[54px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-2xl px-4 text-[16px] font-bold transition-all active:scale-95 sm:w-[228px]'

/** Closing section: the page ends as it starts, with the logo and both ways in. */
export default function BuildsTrustAndIndependence({
  source = 'home-bottom-banner',
}: {
  /** Where the click came from; saved with app and kitchen leads. */
  source?: string
}) {
  return (
    <Section id="builds-independence" aria-labelledby="builds-independence-heading" className="bg-[#F8D878]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="mx-auto flex w-full flex-col items-center text-center"
      >
        <Image src={mbLogoRed} alt="Mother Bhojan" className="mb-7 h-auto w-[230px] sm:w-[300px] lg:mb-9 lg:w-[360px]" />

        <SectionHeader
          id="builds-independence-heading"
          align="center"
          solid="ink"
          marginBottom="mb-7 lg:mb-8"
          classNames={{ header: 'mx-auto max-w-[720px] text-balance', description: 'text-balance !text-ink' }}
          description="Order a fresh, home-cooked meal, or open a kitchen of your own."
          lines={[{ text: 'Every order supports an independent home chef.' }]}
        />

        <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <DownloadAppButton
            source={source}
            openLabel="Order now"
            variant="none"
            className={`${CTA} bg-partner !text-white shadow-btn-partner-sm hover:bg-partner-hover`}
          >
            {APP_CTA_LABEL}
          </DownloadAppButton>

          <OpenKitchenButton
            source={`${source}-kitchen`}
            variant="none"
            className={`${CTA} border-2 border-verified-dark bg-paper !text-ink hover:bg-white`}
          >
            <MLogoIcon className="h-5 w-5" />
            Open your kitchen
          </OpenKitchenButton>
        </div>
      </motion.div>
    </Section>
  )
}
