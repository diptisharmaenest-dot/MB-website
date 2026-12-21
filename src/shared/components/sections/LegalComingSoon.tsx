import { Button, Section } from '@/components'
import { CONTACT_EMAIL } from '@/shared/data/contact'

/**
 * Placeholder for a legal page (Terms, Privacy, Cookies) until its approved text is ready.
 * Same look as the 404 page. Pages using it are noindex and left out of the sitemap.
 */
export default function LegalComingSoon({ title }: { title: string }) {
  return (
    <Section aria-labelledby="legal-heading" className="bg-paper" innerClassName="!pt-36 text-center md:!pt-44">
      <p className="text-[14px] font-semibold uppercase tracking-[0.2em] text-verified-text">Coming soon</p>
      <h1
        id="legal-heading"
        className="mx-auto mt-3 max-w-[720px] text-balance text-[2.5rem] font-semibold leading-[1.1] tracking-[-1px] text-ink lg:text-[3.5rem]"
      >
        {title}
      </h1>
      <p className="mx-auto mt-4 max-w-[520px] text-balance text-[18px] leading-relaxed text-ink/80">
        We’re preparing this page. For any question in the meantime, email us at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="whitespace-nowrap font-semibold !text-partner underline">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
      <div className="mt-8 flex justify-center">
        <Button href="/" variant="partner" className="h-[54px] w-full max-w-[340px] px-8 text-[16px] sm:w-auto">
          Back to home
        </Button>
      </div>
    </Section>
  )
}
