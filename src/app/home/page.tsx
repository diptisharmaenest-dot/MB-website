import { createPageMetadata, ROUTES, SITE_NAME } from '@/shared/seo'
import {
  Hero,
  HowItWorks,
  BiodegradablePackaging,
  WeHandleEverythingElse,
  BuildsTrustAndIndependence,
} from './sections'

import LiveYourNameOnTheDoor from '@/app/home-shared/sections/YourNameOnTheDoor/LiveYourNameOnTheDoor'

/** Re-check the live kitchen list every 10 minutes (matches STORES_REVALIDATE_SECONDS). */
export const revalidate = 600

export const metadata = createPageMetadata({
  title: 'Home',
  absoluteTitle: `Home-Cooked Food Delivery in Mohali | ${SITE_NAME}`,
  description:
    'Order fresh, home-cooked meals from verified home chefs in Mohali, delivered warm to your door. Home chefs can open their own kitchen store.',
  path: ROUTES.home,
})

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <BiodegradablePackaging />
      {/* Sample kitchen: shows home chefs what their own store looks like. */}
      <LiveYourNameOnTheDoor design="classic" />
      <WeHandleEverythingElse />
      <BuildsTrustAndIndependence />
    </>
  )
}
