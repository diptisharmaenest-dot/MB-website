import LegalComingSoon from '@/shared/components/sections/LegalComingSoon'
import { createPageMetadata, ROUTES } from '@/shared/seo'

export const metadata = createPageMetadata({
  title: 'Cookie Policy',
  description: 'The Mother Bhojan cookie policy page is coming soon.',
  path: ROUTES.cookies,
  noIndex: true,
})

export default function Page() {
  return <LegalComingSoon title="Cookie Policy" />
}
