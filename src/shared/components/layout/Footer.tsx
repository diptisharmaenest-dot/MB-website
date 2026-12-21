import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { FiMail, FiMapPin } from "react-icons/fi";
import { DownloadAppButton, OpenKitchenButton, Section } from "@/components";
import { mbLogoRed } from "@/assets";
import { ROUTES } from "@/shared/seo";
import { CONTACT_EMAIL, OFFICE } from "@/shared/data/contact";
import { VERIFIED_TRUST_SECTION_PROPS } from "@/shared/data/verified-kitchen";

/** Hidden for now (pages still reachable by URL): All Kitchens, FAQ and the contact page. */
const companyLinks = [
  { label: "Home", href: ROUTES.home },
  { label: "About", href: ROUTES.about },
  { label: "How it works", href: `${ROUTES.home}#how-it-works` },
  { label: "Sitemap", href: ROUTES.siteMap },
] as const;

/** These pages show "Coming soon" until the approved legal text is ready. */
const infoLinks = [
  { label: "Terms & Conditions", href: ROUTES.terms },
  { label: "Privacy Policy", href: ROUTES.privacy },
  { label: "Cookie Policy", href: ROUTES.cookies },
] as const;

const bottomLinks = [
  { label: "Privacy Policy", href: ROUTES.privacy },
  { label: "Cookie Policy", href: ROUTES.cookies },
  { label: "Sitemap", href: ROUTES.siteMap },
] as const;

const LINK =
  "inline-flex min-h-10 items-center text-[15px] !text-footer-text/80 transition-colors duration-200 hover:!text-yellow sm:min-h-9";

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-[13px] font-bold uppercase tracking-[0.16em] text-white">{title}</h3>
      <ul className="flex flex-col">{children}</ul>
    </div>
  );
}

/** Store badge. The store links are not live yet, so it opens the app popup ("Coming soon" / notify me). */
function StoreBadge({ store }: { store: "android" | "ios" }) {
  const android = store === "android";
  const inner = (
    <>
      {android ? (
        <FaGooglePlay className="h-6 w-6 shrink-0" aria-hidden />
      ) : (
        <FaApple className="h-7 w-7 shrink-0" aria-hidden />
      )}
      <span className="flex flex-col text-left leading-none">
        <span className="text-[10px] font-medium uppercase tracking-wide text-white/70">
          {android ? "Get it on" : "Download on the"}
        </span>
        <span className="mt-1 text-[17px] font-semibold tracking-tight">{android ? "Google Play" : "App Store"}</span>
      </span>
    </>
  );
  return (
    <DownloadAppButton
      source={`footer-${store}`}
      openLabel={inner}
      variant="none"
      className="inline-flex h-[54px] w-[180px] cursor-pointer items-center gap-3 rounded-xl border border-white/20 bg-black px-4 !text-white transition hover:-translate-y-0.5 hover:border-white/40"
    >
      {inner}
    </DownloadAppButton>
  );
}

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer id="site-footer" className="bg-ink text-footer-text" {...VERIFIED_TRUST_SECTION_PROPS}>
      <Section flushTop flushBottom innerClassName="pt-12 xl:pt-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 pb-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.8fr)_minmax(0,0.8fr)_auto] lg:gap-x-12 xl:pb-14">
          {/* Brand. Social icons can go here once the real pages are set. */}
          <div className="col-span-2 flex max-w-[380px] flex-col items-start gap-5 lg:col-span-1">
            <Link href={ROUTES.home} aria-label="Mother Bhojan home" className="inline-block w-fit transition hover:opacity-85">
              <Image src={mbLogoRed} alt="Mother Bhojan" className="h-auto w-[200px] xl:w-[230px]" />
            </Link>
            <p className="text-[15px] leading-relaxed text-footer-text/80">
              Verified home kitchens and real home chefs, with fresh meals delivered warm across Mohali.
            </p>
            <div className="flex flex-col gap-2 text-[14px] text-footer-text/70">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 !text-footer-text/70 transition-colors hover:!text-yellow"
              >
                <FiMail className="h-4 w-4 shrink-0" aria-hidden />
                {CONTACT_EMAIL}
              </a>
              <span className="inline-flex items-start gap-2">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>{OFFICE.lines.join(" ")}</span>
              </span>
            </div>
          </div>

          <FooterColumn title="Company">
            {companyLinks.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className={LINK}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <OpenKitchenButton source="footer" variant="none" className={LINK}>
                For home chefs
              </OpenKitchenButton>
            </li>
          </FooterColumn>

          <FooterColumn title="Info">
            {infoLinks.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className={LINK}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
                Contact us
              </a>
            </li>
          </FooterColumn>

          <div className="col-span-2 lg:col-span-1">
            <h3 className="mb-3 text-[13px] font-bold uppercase tracking-[0.16em] text-white">Get the app</h3>
            <div className="flex flex-wrap gap-3 lg:flex-col">
              <StoreBadge store="android" />
              <StoreBadge store="ios" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1 border-t border-white/10 py-4 text-[14px] text-footer-text/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © {year} Mother Bhojan. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            {bottomLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="inline-flex min-h-10 items-center !text-footer-text/60 transition-colors duration-200 hover:!text-yellow"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </Section>
    </footer>
  );
};

export default Footer;
