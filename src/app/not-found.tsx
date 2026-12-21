import { Button, Section } from '@/components'
import { createPageMetadata } from '@/shared/seo'
import MLogoIcon from '@/shared/components/ui/MLogoIcon'

export const metadata = createPageMetadata({
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist on Mother Bhojan.',
  noIndex: true,
})

export default function NotFound() {
  return (
    <Section aria-labelledby="not-found-heading" className="bg-paper" innerClassName="!pt-36 text-center md:!pt-44">
      <p className="text-[14px] font-semibold uppercase tracking-[0.2em] text-verified-text">Page not found</p>
      <h1 id="not-found-heading" className="mx-auto mt-3 max-w-[720px] text-balance text-[2.5rem] font-semibold leading-[1.1] tracking-[-1px] text-ink lg:text-[3.5rem]">
        This page isn’t <span className="text-partner">on the menu.</span>
      </h1>
      <p className="mx-auto mt-4 max-w-[520px] text-balance text-[18px] leading-relaxed text-ink/80">
        It may have moved, or the link may be wrong.
      </p>
      <div className="mx-auto mt-8 flex max-w-[480px] flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
        <Button href="/" variant="partner" className="h-[54px] w-full px-8 text-[16px] sm:w-auto">
          Back to home
        </Button>
        <Button
          href="/join?from=not-found"
          variant="none"
          className="h-[54px] w-full whitespace-nowrap border-2 border-verified-dark bg-white px-7 text-[16px] !text-ink hover:bg-verified-pill sm:w-auto"
        >
          <MLogoIcon className="h-5 w-5" />
          Open your kitchen
        </Button>
      </div>
    </Section>
  )
}
