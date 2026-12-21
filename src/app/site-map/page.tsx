import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'
import { Section } from '@/components'
import { DEMO_STORE_SLUG } from '@/app/kitchens/demo-store'
import { createPageMetadata, ROUTES } from '@/shared/seo'

export const metadata = createPageMetadata({
  title: 'Sitemap',
  description: 'All pages on the Mother Bhojan website in one place.',
  path: ROUTES.siteMap,
})

/** Human-readable sitemap, linked from the footer. Search engines use /sitemap.xml. */
const GROUPS: { title: string; links: { label: string; href: string; note?: string }[] }[] = [
  {
    title: 'Main pages',
    links: [
      { label: 'Home', href: ROUTES.home },
      { label: 'About us', href: ROUTES.about, note: 'Our founder, our team and our promise' },
      { label: 'Open your kitchen', href: ROUTES.join, note: 'Apply to cook with Mother Bhojan' },
      { label: 'Sample kitchen store', href: `${ROUTES.kitchens}/${DEMO_STORE_SLUG}`, note: 'See what a chef’s store looks like' },
    ],
  },
  {
    title: 'On the home page',
    links: [
      { label: 'How it works', href: `${ROUTES.home}#how-it-works` },
      { label: 'Our packaging', href: `${ROUTES.home}#packaging` },
      { label: 'Your own kitchen store', href: `${ROUTES.home}#your-name-on-the-door` },
      { label: 'What we do for home chefs', href: `${ROUTES.home}#we-handle-everything` },
    ],
  },
  {
    title: 'About Mother Bhojan',
    links: [
      { label: 'Our promise', href: `${ROUTES.about}#what-we-believe` },
      { label: 'The team', href: `${ROUTES.about}#the-team` },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms & Conditions', href: ROUTES.terms },
      { label: 'Privacy Policy', href: ROUTES.privacy },
      { label: 'Cookie Policy', href: ROUTES.cookies },
    ],
  },
]

export default function SiteMapPage() {
  return (
    <Section aria-labelledby="sitemap-heading" className="bg-paper" innerClassName="!pt-36 md:!pt-44">
      <p className="text-[14px] font-semibold uppercase tracking-[0.2em] text-verified-text">Sitemap</p>
      <h1 id="sitemap-heading" className="mt-3 text-[2.5rem] font-semibold leading-[1.1] tracking-[-1px] text-ink lg:text-[3.25rem]">
        Find your way around
      </h1>
      <p className="mt-4 max-w-[560px] text-[18px] leading-relaxed text-ink/75">Every page on the Mother Bhojan website, in one place.</p>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {GROUPS.map((group) => (
          <nav
            key={group.title}
            aria-label={group.title}
            className="rounded-[24px] border border-border-card bg-white p-6 shadow-[0_8px_28px_rgba(42,31,24,0.06)]"
          >
            <h2 className="text-[18px] font-bold text-ink">{group.title}</h2>
            <span className="mt-2 block h-0.5 w-8 rounded-full bg-verified" aria-hidden />
            <ul className="mt-4 space-y-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group inline-flex items-start gap-1.5 text-[16px] font-semibold !text-ink hover:!text-partner">
                    {link.label}
                    <FiArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-ink/40 group-hover:text-partner" aria-hidden />
                  </Link>
                  {link.note ? <p className="text-[14px] leading-snug text-ink/60">{link.note}</p> : null}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <p className="mt-10 text-[14px] text-ink/60">
        For search engines:{' '}
        <a href="/sitemap.xml" className="font-semibold !text-ink/75 underline hover:!text-partner">
          sitemap.xml
        </a>
      </p>
    </Section>
  )
}
