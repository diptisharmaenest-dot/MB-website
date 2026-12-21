import LegalComingSoon from '@/shared/components/sections/LegalComingSoon'
import { createPageMetadata, ROUTES } from '@/shared/seo'

export const metadata = createPageMetadata({
  title: 'Terms & Conditions',
  description: 'The Mother Bhojan terms and conditions page is coming soon.',
  path: ROUTES.terms,
  noIndex: true,
})

export default function Page() {
  return <LegalComingSoon title="Terms & Conditions" />
}
