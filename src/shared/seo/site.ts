/** Public marketing site configuration for metadata, sitemap, and JSON-LD. */
export const SITE_NAME = 'Mother Bhojan'

export const SITE_TAGLINE = 'Verified home food from home chefs near you'

/** Cities where Mother Bhojan currently delivers. */
export const SERVICE_CITIES = ['Mohali'] as const

export const DEFAULT_DESCRIPTION =
  'Mother Bhojan is a marketplace for verified home kitchens. Home chefs cook in their own kitchens, and customers nearby order fresh, home-cooked meals. Now launching in Mohali.'

/** Default OG/Twitter image (absolute URL resolved via metadataBase). */
/** 1200×630 share card (logo and tagline) in public/. */
export const DEFAULT_OG_IMAGE_PATH = '/og-image.png'

export const ROUTES = {
  home: '/',
  about: '/about',
  kitchens: '/kitchens',
  join: '/join',
  faq: '/faq',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
  cookies: '/cookies',
  refunds: '/refunds',
  siteMap: '/site-map',
} as const

/** Production canonical origin — set in `.env.production` as `NEXT_PUBLIC_SITE_URL`. */
export function getSiteUrl(): URL {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').trim()
  const normalized = raw.replace(/\/+$/, '')
  return new URL(normalized)
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl()
  if (!path || path === '/') return base.origin
  return new URL(path.startsWith('/') ? path : `/${path}`, base).toString()
}
