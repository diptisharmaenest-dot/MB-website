"use client";

import { useEffect, useState } from "react";
import OpenKitchenButton from '@/shared/components/ui/OpenKitchenButton'
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import clsx from "clsx";
import { DownloadAppButton, SECTION_PX, SectionContainer } from "@/components";
import { mbLogoRed } from "@/assets";
import { ROUTES } from "@/shared/seo";
import { APP_CTA_LABEL } from '@/shared/data/app-download'
import MLogoIcon from '@/shared/components/ui/MLogoIcon'

const navLinks = [
  { label: "Home", path: ROUTES.home },
  { label: "About", path: ROUTES.about },
  // Switched off for now (see redirects in next.config.ts) — uncomment to show again.
  // { label: "Kitchens", path: ROUTES.kitchens },
  // { label: "FAQ", path: ROUTES.faq },
];

function normalizePath(pathname: string) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}

function isNavActive(pathname: string, href: string) {
  const path = normalizePath(pathname);
  const link = normalizePath(href);
  if (link === "/") return path === "/";
  return path === link || path.startsWith(`${link}/`);
}

/** Home pages with the full-screen video hero: the header only appears after the hero. */
function hasVideoHero(pathname: string) {
  const path = normalizePath(pathname);
  return path === ROUTES.home || path === "/home";
}

type NavLinkProps = {
  href: string;
  label: string;
  isActive: boolean;
  onClick?: () => void;
};

function DesktopNavLink({ href, label, isActive, onClick }: NavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={clsx(
        "relative px-3.5 py-2 font-jakarta text-[15px] transition-colors duration-200",
        isActive
          ? "!font-bold !text-customer"
          : "!font-medium !text-ink/80 hover:!text-customer",
      )}
    >
      {label}
      {isActive ? (
        <span
          aria-hidden
          className="absolute bottom-0 left-3.5 right-3.5 h-[3px] rounded-full bg-customer"
        />
      ) : null}
    </Link>
  );
}

function MobileNavLink({
  href,
  label,
  isActive,
  onClick,
}: NavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={clsx(
        "block px-1 py-2.5 font-jakarta text-sm",
        isActive ? "font-bold text-customer" : "font-medium text-ink/80",
      )}
    >
      {label}
    </Link>
  );
}

const Header = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const path = normalizePath(pathname);
  const videoHero = hasVideoHero(path);
  /** The join page is the form itself, so its header has no "Open your kitchen" button. */
  const onJoin = path === ROUTES.join;
  const [pastHero, setPastHero] = useState(false);
  /** Home only: no header over the hero; once it has scrolled away, the header pins to the top. */
  const pinned = videoHero && pastHero;

  useEffect(() => {
    const hero = videoHero ? document.getElementById("hero") : null;
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setPastHero(!entry.isIntersecting);
        setOpen(false);
      },
      { rootMargin: "-80px 0px 0px 0px" },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [videoHero, path]);

  // The home hero carries its own logo and buttons.
  if (videoHero && !pinned) return null;

  return (
    <header
      className={clsx(
        "top-0 left-0 z-90 w-full",
        pinned
          ? "fixed bg-paper/95 shadow-[0_4px_20px_rgba(42,31,24,0.1)] backdrop-blur-md transition-transform duration-300 ease-out starting:-translate-y-full motion-reduce:transition-none"
          : "absolute bg-transparent",
      )}
    >
      <SectionContainer noPaddingX className={SECTION_PX} fullWidth>
        <div className={clsx("flex items-center justify-between gap-4", pinned ? "py-2" : "py-3 md:py-4")}>
          <Link
            href={ROUTES.home}
            aria-label="Mother Bhojan home"
            className="shrink-0"
          >
            <Image
              src={mbLogoRed}
              alt="Mother Bhojan"
              priority
              className={clsx(
                "w-auto object-contain",
                pinned ? "h-10 md:h-12" : "h-12 md:h-[60px]",
              )}
            />
          </Link>

          {/* Desktop glass nav */}
          <div
            className={clsx(
              "hidden items-center rounded-[12px] border border-white/80 p-2 shadow-[0_8px_28px_rgba(42,31,24,0.1)] backdrop-blur-xl lg:flex",
              pinned ? "bg-paper/95" : "bg-white/55",
            )}
          >
            <nav className="flex items-center gap-1" aria-label="Primary">
              {navLinks.map((item) => (
                <DesktopNavLink
                  key={item.label}
                  href={item.path}
                  label={item.label}
                  isActive={isNavActive(path, item.path)}
                />
              ))}
            </nav>
            {onJoin ? null : (
              <OpenKitchenButton
                source="header-kitchen"
                variant="none"
                className="ml-3 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[12px] border-2 border-verified bg-white/80 px-5 text-[14px] font-bold text-ink transition hover:bg-verified-pill"
              >
                <MLogoIcon className="h-4 w-4" />
                Open your kitchen
              </OpenKitchenButton>
            )}
            <DownloadAppButton
              source="header"
              openLabel="Order now"
              variant="customer"
              size="sm"
              className="ml-2 !h-10 !min-h-10 !py-0 rounded-[12px] !px-5 !text-[14px] font-bold"
            >
              {APP_CTA_LABEL}
            </DownloadAppButton>
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className={clsx(
              "inline-flex cursor-pointer items-center justify-center rounded-[12px] border border-white/80 px-3 py-2 text-xl !text-ink shadow-[0_8px_28px_rgba(42,31,24,0.1)] backdrop-blur-xl lg:hidden",
              pinned ? "bg-paper/95" : "bg-white/55",
            )}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </SectionContainer>

      {open ? (
        <div className="absolute inset-x-0 top-full z-40 border-b border-ink/8 bg-white lg:hidden">
          <div className="space-y-2 px-6 py-5">
            {navLinks.map((item) => (
              <MobileNavLink
                key={item.label}
                href={item.path}
                label={item.label}
                isActive={isNavActive(path, item.path)}
                onClick={() => setOpen(false)}
              />
            ))}
            {onJoin ? null : (
              <OpenKitchenButton
                source="header-mobile-menu-kitchen"
                variant="none"
                className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border-2 border-verified py-2.5 text-[14px] font-bold text-ink"
                onClick={() => setOpen(false)}
              >
                <MLogoIcon className="h-4 w-4" />
                Open your kitchen
              </OpenKitchenButton>
            )}
            <DownloadAppButton
              source="header-mobile-menu"
              openLabel="Order now"
              variant="customer"
              size="sm"
              fullWidth
              className="mt-3"
              onClick={() => setOpen(false)}
            >
              {APP_CTA_LABEL}
            </DownloadAppButton>
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Header;
