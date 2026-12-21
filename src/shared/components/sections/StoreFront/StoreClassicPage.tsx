'use client'

import { useCallback, useEffect, useState } from 'react'
import Image, { type StaticImageData } from 'next/image'
import VegMark from './VegMark'
import KitchenMap from './KitchenMap'
import Link from 'next/link'
import clsx from 'clsx'
import { FaFacebookF, FaInstagram } from 'react-icons/fa'
import { LuArrowLeft, LuCalendarDays, LuChefHat, LuMapPin, LuPlay, LuShare2, LuShoppingBag, LuStar, LuTruck, LuUtensils } from 'react-icons/lu'
import { mbLogoRed, mLogo } from '@/assets'
import type { StoreFrontCategory } from './StoreFront'
import { ScheduleModal, nextPreorderSlot, type WeeklySchedule } from './schedule'
import { StoreWelcome } from './welcome'
import { StoreNotifyForm } from './notify'
import { HowToOrderModal } from './how-to-order'
import { useAppDownload } from '@/providers/AppDownloadProvider'
import { androidOpenAppUrl } from '@/shared/data/app-download'

/**
 * Kitchen page for the main Home ("first version") — Cookin-style layout:
 * narrow store profile on the left, wide grid of dish cards on the right.
 * Mother Bhojan branding; real back-end data only; delivery only.
 */

type Img = string | StaticImageData

export type StoreClassicPageProps = {
  name: string
  byLine: string
  description?: string | null
  avatar?: Img | null
  cover?: Img | null
  rating?: { value: number; count: number } | null
  city: string
  categories: StoreFrontCategory[]
  backHref?: string
  /** Example store (Kiran's Kitchen) — shows the welcome banner. */
  isDemo?: boolean
  schedule?: WeeklySchedule
  cookName?: string
}

const ROUND_BTN =
  'flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white shadow-[0_6px_18px_-8px_rgba(42,31,24,0.35)] transition hover:-translate-y-0.5'
const CARD = 'rounded-[14px] bg-white ring-1 ring-ink/8 shadow-[0_10px_26px_-22px_rgba(42,31,24,0.45)]'

/** "Want to know more about Mother Bhojan?" + red "Explore [logo]" button back to the main site. */
function ExploreMotherBhojan({ href, className }: { href: string; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[14px] leading-snug text-ink/60">Want to know more about Mother Bhojan?</p>
      <Link
        href={href}
        aria-label="Explore Mother Bhojan"
        className="mt-3 inline-flex h-12 items-center gap-2 rounded-[12px] bg-partner px-5 !text-white shadow-[0_10px_22px_-12px_rgba(219,26,26,0.7)] transition hover:-translate-y-0.5 hover:bg-partner-hover"
      >
        <span className="text-[15px] font-bold">Explore</span>
        {/* The red logo, shown in white on the red button. */}
        <Image src={mbLogoRed} alt="" className="h-7 w-auto brightness-0 invert" />
      </Link>
    </div>
  )
}

export default function StoreClassicPage({ name, byLine, description, avatar, cover, rating, city, categories, backHref, schedule, cookName, isDemo = false }: StoreClassicPageProps) {
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [howToOpen, setHowToOpen] = useState(false)
  const closeHowTo = useCallback(() => setHowToOpen(false), [])
  const { appInstalled, openDownload } = useAppDownload()
  /** Ordering happens in the app: a dish tap opens the app if installed, otherwise the download popup. */
  const orderInApp = () => {
    if (appInstalled) {
      window.location.href = androidOpenAppUrl()
      return
    }
    openDownload('store-dish')
  }
  const cats = categories.filter((c) => c.dishes.length > 0)
  const [copied, setCopied] = useState(false)
  // Needs the visitor's date, so it is worked out after mount.
  const [preorder, setPreorder] = useState<ReturnType<typeof nextPreorderSlot>>(null)
  useEffect(() => {
    if (schedule) setPreorder(nextPreorderSlot(schedule))
  }, [schedule])

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: name, url })
      else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1800)
      }
    } catch {
      /* cancelled */
    }
  }

  return (
    <div className="font-jakarta text-ink">
      {/* Top bar — back · share. Ordering happens in the app, so the page has no cart. */}
      <div className="sticky top-3 z-30 mb-5 flex items-center justify-between gap-3">
        <Link href={backHref || '/'} aria-label="Back" className={ROUND_BTN}>
          <LuArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex items-center gap-2.5">
          <button type="button" onClick={share} aria-label="Share this kitchen" className={clsx(ROUND_BTN, 'relative')}>
            <LuShare2 className="h-5 w-5" />
            {copied ? (
              <span className="absolute -bottom-8 right-0 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[13px] text-white">Link copied</span>
            ) : null}
          </button>
        </div>
      </div>

      <StoreWelcome cookName={cookName || name} storeName={name} avatar={avatar} city={city} sample={isDemo} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[420px_minmax(0,1fr)] xl:gap-12">
        {/* ------------------------- Store profile ------------------------- */}
        <aside className="space-y-4 lg:sticky lg:top-5">
          {/* Phones/tablets: a centred profile card. Desktop: a plain left column. */}
          <div className="max-lg:overflow-hidden max-lg:rounded-[14px] max-lg:bg-white max-lg:pb-5 max-lg:text-center max-lg:ring-1 max-lg:ring-ink/8">
            <div className="relative h-[136px] overflow-hidden rounded-[12px] bg-ink max-lg:h-[160px] max-lg:rounded-none xl:h-[157px]">
              {cover ? <Image src={cover} alt="" fill sizes="(min-width: 1280px) 420px, (min-width: 1024px) 340px, 100vw" className="object-cover" unoptimized={typeof cover === 'string'} /> : null}
            </div>
            <span className="relative -mt-9 ml-3 flex h-[72px] w-[72px] items-center max-lg:mx-auto xl:-mt-12 xl:ml-4 xl:h-24 xl:w-24 justify-center overflow-hidden rounded-full bg-surface ring-[3px] ring-white">
              {avatar ? (
                <Image src={avatar} alt="" fill sizes="96px" className="object-cover" unoptimized={typeof avatar === 'string'} />
              ) : (
                <LuChefHat className="h-8 w-8 text-ink-soft" aria-hidden />
              )}
            </span>
            <div className="mt-2.5 flex items-center gap-2 max-lg:justify-center max-lg:px-4">
              <h1 className="min-w-0 break-words text-[20px] font-semibold leading-tight xl:text-[24px]">{name}</h1>
              {/* A sample store is not a verified kitchen, so it gets no badge. */}
              {isDemo ? null : (
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-verified" title="Verified on Mother Bhojan">
                  <Image src={mLogo} alt="Verified on Mother Bhojan" width={16} height={16} />
                </span>
              )}
            </div>
            {byLine ? <p className="mt-0.5 text-[14px] text-ink/75 max-lg:px-4">{byLine}</p> : null}
            {/* A sample store is not on Mother Bhojan, so it gets no "New on Mother Bhojan" pill. */}
            {isDemo && !(rating && rating.count > 0) ? null : (
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-[14px] text-ink/75">
                <LuStar className="h-3.5 w-3.5 fill-yellow text-yellow" aria-hidden />
                {rating && rating.count > 0 ? (
                  <>
                    <b className="text-ink">{rating.value.toFixed(1)}</b> · {rating.count} reviews
                  </>
                ) : (
                  'New on Mother Bhojan'
                )}
              </p>
            )}
            {/* Sample store: a preview of the social icons a kitchen can show (no real pages to link to). */}
            {isDemo ? (
              <div className="mt-3 flex gap-2 max-lg:justify-center" aria-hidden>
                <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-surface text-ink/60">
                  <FaInstagram className="h-4 w-4" />
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-surface text-ink/60">
                  <FaFacebookF className="h-4 w-4" />
                </span>
              </div>
            ) : null}
            {description ? <p className="mt-3 text-[14px] leading-[1.6] text-ink/75 max-lg:px-5">{description}</p> : null}
          </div>

          {/* How to order */}
          <button
            type="button"
            onClick={() => setHowToOpen(true)}
            className={clsx(CARD, 'flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left transition hover:-translate-y-0.5')}
          >
            <span>
              <span className="block text-[14px] font-semibold">How to order</span>
              <span className="block text-[14px] text-ink/75">Watch a 30-second guide to placing an order</span>
            </span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-partner text-white">
              <LuPlay className="ml-0.5 h-5 w-5 fill-current" aria-hidden />
            </span>
          </button>

          {/* Location + schedule + notify */}
          <div className={clsx(CARD, 'space-y-3 p-4')}>
            <p className="flex items-center gap-2 text-[14px] text-ink/75">
              <LuMapPin className="h-4 w-4 text-customer" aria-hidden /> Home kitchen · {city}
            </p>
            <KitchenMap city={city} interactive className="h-[140px]" />
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-[14px] font-semibold">
                <LuTruck className="h-4 w-4" aria-hidden /> Delivery
              </p>
              <button
                type="button"
                onClick={() => setScheduleOpen(true)}
                className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-[10px] bg-ink px-3 text-[14px] font-semibold text-white transition hover:bg-ink/85"
              >
                <LuCalendarDays className="h-4 w-4" aria-hidden /> View schedule
              </button>
            </div>
            {preorder ? (
              <div className="rounded-[10px] bg-paper px-3 py-2.5">
                <p className="text-[14px] font-semibold">
                  Pre-order for {preorder.date} · {preorder.slot.replace(' · ', ', ')}
                </p>
                <p className="mt-1 text-[14px] text-ink/75">Order in the app for any day this week.</p>
              </div>
            ) : null}
            {/* No sign-ups for a sample cook: there will never be new dishes to report. */}
            {isDemo ? null : (
              <div className="rounded-[10px] bg-paper p-3">
                <p className="text-[14px] font-semibold">Get notified about new dishes</p>
                <StoreNotifyForm cookName={cookName || name} source="store-new-dishes" />
              </div>
            )}
          </div>

          <ExploreMotherBhojan href={backHref || '/'} className="px-1 pt-1 max-lg:hidden" />
        </aside>

        {/* ------------------------------ Menu ----------------------------- */}
        <div className="min-w-0">
          {cats.length === 0 ? (
            <p className={clsx(CARD, 'p-6 text-[15px] text-ink/75')}>The menu is being prepared. Please check back soon.</p>
          ) : null}
          {cats.map((c) => (
            <section key={c.name} className="mb-8">
              <h2 className="mb-3 text-[22px] font-semibold">{c.name}</h2>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
                {c.dishes.map((d) => (
                  <li key={d.name}>
                    <button
                      type="button"
                      onClick={orderInApp}
                      aria-label={`Order ${d.name}, ₹${d.price}, in the Mother Bhojan app`}
                      className={clsx(
                        CARD,
                        'group flex h-full w-full cursor-pointer flex-col gap-3 p-2.5 text-left transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verified-dark sm:flex-row sm:pl-3.5',
                      )}
                    >
                      <span className="flex min-w-0 flex-1 flex-col px-1 py-1 sm:px-0">
                        <span className="line-clamp-2 text-[15px] font-semibold leading-snug">
                          {typeof d.veg === 'boolean' ? <VegMark veg={d.veg} className="mr-1.5" /> : null}
                          {d.name}
                        </span>
                        <span className="mt-1 text-[14px] font-medium text-ink/80">₹{d.price}</span>
                        {d.description ? (
                          <span className="mt-1.5 line-clamp-3 text-[13px] leading-snug text-ink/75">{d.description}</span>
                        ) : null}
                        <span className="mt-auto flex items-end justify-between gap-2 pt-2">
                          {typeof d.available === 'boolean' ? (
                            <span>
                              <span
                                className={clsx(
                                  'inline-block rounded px-1.5 py-0.5 text-[13px] font-medium',
                                  d.available ? 'bg-verified-pill text-verified-text' : 'bg-surface text-ink/75',
                                )}
                              >
                                {d.available ? 'Available' : 'Not available'}
                              </span>
                            </span>
                          ) : (
                            <span />
                          )}
                          {d.available === false ? null : (
                            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-partner px-3 py-1.5 text-[13px] font-semibold text-white shadow-sm transition group-hover:bg-partner-hover">
                              <LuShoppingBag className="h-4 w-4" aria-hidden />
                              Order in app
                            </span>
                          )}
                        </span>
                      </span>
                      <span className="relative order-first h-[200px] w-full shrink-0 overflow-hidden rounded-[10px] bg-surface sm:order-none sm:h-[110px] sm:w-[80px]">
                        {d.image ? (
                          <Image src={d.image} alt={d.name} fill sizes="(min-width: 640px) 80px, 100vw" className="object-cover" unoptimized={typeof d.image === 'string'} />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center">
                            <LuUtensils className="h-6 w-6 text-ink/25" aria-hidden />
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <ExploreMotherBhojan href={backHref || '/'} className="pt-4 text-center lg:hidden" />
        </div>
      </div>

      <p className="mt-8 border-t border-ink/10 pt-6 text-center text-[14px] text-ink/75">
        © {new Date().getFullYear()} Mother Bhojan
      </p>
      <HowToOrderModal open={howToOpen} onClose={closeHowTo} />
      <ScheduleModal open={scheduleOpen} onClose={() => setScheduleOpen(false)} cookName={cookName || name} schedule={schedule} />
    </div>
  )
}
