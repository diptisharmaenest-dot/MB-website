import { Section } from '@/components'

/**
 * About: the legal details, kept small. Office and email are in the footer.
 * CIN, GSTIN and the FSSAI licence are left out until the real numbers are confirmed.
 */
const CompanyClosing = () => (
  <Section id="company" aria-labelledby="company-heading" noPaddingY className="bg-paper" innerClassName="!py-12 lg:!py-16">
    <div className="max-w-[820px]">
      <h2 id="company-heading" className="text-balance text-[14px] font-semibold uppercase leading-snug tracking-[0.2em] text-verified-text">
        The company behind Mother Bhojan
      </h2>
      <p className="mt-2 text-pretty text-[15px] leading-relaxed text-ink/75">
        Mother Bhojan is operated by <strong className="font-semibold text-ink">Womro Solutions Private Limited</strong>,
        a technology company incorporated in India under the Companies Act, 2013. Mother Bhojan is our first product.
      </p>
    </div>
  </Section>
)

export default CompanyClosing
