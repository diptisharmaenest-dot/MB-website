import type { MetadataRoute } from 'next'
import { fetchChefsStores } from '@/features/chefData/services/stores.api'
import { ROUTES, absoluteUrl, getSiteUrl } from '@/shared/seo'
import { SHOW_LIVE_KITCHENS } from '@/shared/data/kitchens-launch'

/** Kitchens, FAQ and Contact are left out while they redirect to Home (see next.config.ts).
 * Terms, Privacy and Cookies show "Coming soon" (noindex); add them here once their text is live. */
const STATIC_PATHS: { path: string; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number }[] = [
  { path: ROUTES.home, changeFrequency: 'weekly', priority: 1 },
  { path: ROUTES.about, changeFrequency: 'monthly', priority: 0.8 },
  { path: ROUTES.join, changeFrequency: 'monthly', priority: 0.75 },
  { path: ROUTES.siteMap, changeFrequency: 'monthly', priority: 0.3 },
]

export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl()
  const lastModified = new Date()

  const entries: MetadataRoute.Sitemap = STATIC_PATHS.map(({ path, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  }))

  // Real kitchen pages are listed only once kitchens are live (see kitchens-launch.ts).
  if (SHOW_LIVE_KITCHENS) try {
    const stores = await fetchChefsStores()
    for (const store of stores) {
      const storeId = store.storeId.trim()
      if (!storeId) continue
      entries.push({
        url: absoluteUrl(`${ROUTES.kitchens}/${encodeURIComponent(storeId)}`),
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.7,
      })
    }
  } catch {
    // Build without API env: static pages only.
  }

  if (!entries.some((e) => e.url === siteUrl.origin || e.url === absoluteUrl('/'))) {
    entries.unshift({
      url: absoluteUrl('/'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    })
  }

  return entries
}
