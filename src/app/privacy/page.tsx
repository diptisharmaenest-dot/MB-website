import LegalComingSoon from '@/shared/components/sections/LegalComingSoon'
import { createPageMetadata, ROUTES } from '@/shared/seo'

export const metadata = createPageMetadata({
  title: 'Privacy Policy',
  description: 'The Mother Bhojan privacy policy page is coming soon.',
  path: ROUTES.privacy,
  noIndex: true,
})

export default function Page() {
  return <LegalComingSoon title="Privacy Policy" />
}
