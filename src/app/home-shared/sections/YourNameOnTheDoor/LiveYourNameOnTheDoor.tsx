import { ROUTES } from '@/shared/seo'
import YourNameOnTheDoor from './index'
import { DEMO_STORE_SLUG } from '@/app/kitchens/demo-store'

/**
 * Kitchen-leads version: always shows the sample kitchen (Kiran's Kitchen) so
 * home chefs can see what their own store will look like before they apply.
 */
export default function LiveYourNameOnTheDoor({ design = 'classic' }: { design?: 'classic' | 'v2' }) {
  // "See your store" opens the Kiran's Kitchen example store in the matching design.
  const href = `${ROUTES.kitchens}/${DEMO_STORE_SLUG}${design === 'v2' ? '?design=v2' : ''}`
  // The kitchen page opens in the same design as the home version it came from.
  return <YourNameOnTheDoor design={design} exampleStoreHref={href} />
}
