import type { Metadata } from 'next'
import './globals.css'
import { jakarta, pacifico } from '@/shared/theme/fonts'
import { AppProviders } from '@/providers'
import MainLayout from '@/components/layout/MainLayout'
import { JsonLd, createRootMetadata, absoluteUrl, SITE_NAME, SITE_TAGLINE, DEFAULT_OG_IMAGE_PATH } from '@/shared/seo'
import { CONTACT_EMAIL, SUPPORT_HOURS } from '@/shared/data/contact'

export const metadata: Metadata = createRootMetadata()

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const siteUrl = absoluteUrl('/')
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: siteUrl,
      description: SITE_TAGLINE,
      inLanguage: 'en-IN',
      publisher: { '@type': 'Organization', name: SITE_NAME, url: siteUrl },
    },
    {
      '@context': 'https://schema.org',
      // LocalBusiness is a kind of Organization: adds the Mohali office and support hours for local search.
      '@type': 'LocalBusiness',
      name: SITE_NAME,
      url: siteUrl,
      description: SITE_TAGLINE,
      image: absoluteUrl(DEFAULT_OG_IMAGE_PATH),
      email: CONTACT_EMAIL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot No. D-199, 2nd Floor, Phase 8B, Industrial Area',
        addressLocality: 'Mohali',
        addressRegion: 'Punjab',
        postalCode: '160055',
        addressCountry: 'IN',
      },
      areaServed: { '@type': 'City', name: 'Mohali' },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: `${SUPPORT_HOURS.openHour}:00`,
        closes: `${SUPPORT_HOURS.closeHour}:00`,
      },
    },
  ]

  return (
    <html lang="en" className={`${jakarta.variable} ${pacifico.variable}`}>
      <body className="font-jakarta overflow-x-clip w-full max-w-full" suppressHydrationWarning>
        <JsonLd data={structuredData} />
        <AppProviders>
          <MainLayout>{children}</MainLayout>
        </AppProviders>
      </body>
    </html>
  )
}
