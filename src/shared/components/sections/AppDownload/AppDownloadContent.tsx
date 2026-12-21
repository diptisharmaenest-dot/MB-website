'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { FaApple, FaGooglePlay } from 'react-icons/fa'
import { FiCheck } from 'react-icons/fi'
import Button from '@/shared/components/ui/Button'
import { appQr, mLogo } from '@/assets/images'
import { submitAppWaitlist } from '@/features/appDownload'
import { CONTACT_EMAIL } from '@/shared/data/contact'
import { isRateLimited } from '@/shared/lib'
import {
  isAppLive,
  isValidContact,
  storeUrlFor,
  type AppPlatform,
} from '@/shared/data/app-download'

const BENEFITS = [
  'Order from verified home chefs',
  'Track your meal to your door',
  'Get help from a real person',
] as const

type StoreKey = 'ios' | 'android'

const STORES: Record<StoreKey, { top: string; name: string; Icon: typeof FaApple }> = {
  ios: { top: 'Download on the', name: 'App Store', Icon: FaApple },
  android: { top: 'Get it on', name: 'Google Play', Icon: FaGooglePlay },
}

function StoreBadge({ store, compact }: { store: StoreKey; compact?: boolean }) {
  const { top, name, Icon } = STORES[store]
  const url = storeUrlFor(store)
  const inner = (
    <>
      <Icon className={clsx('shrink-0', compact ? 'h-5 w-5' : 'h-6 w-6')} aria-hidden />
      <span className="flex flex-col items-start leading-none">
        <span className={clsx('whitespace-nowrap text-[13px] font-medium', url ? 'text-white/80' : 'text-ink/70')}>{url ? top : 'Coming soon'}</span>
        <span className={clsx('mt-1 whitespace-nowrap font-bold tracking-tight', compact ? 'text-[15px]' : 'text-[17px]')}>{name}</span>
      </span>
    </>
  )
  const base =
    'relative inline-flex min-h-[52px] min-w-0 flex-1 items-center gap-2.5 rounded-2xl border px-3.5 py-2.5'
  if (!url) {
    return (
      <span className={clsx(base, 'cursor-default border-border-card bg-white text-ink/75')}>
        {inner}
      </span>
    )
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(base, 'border-white/10 bg-ink !text-white shadow-[0_6px_16px_-6px_rgba(42,31,24,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110')}
    >
      {inner}
    </a>
  )
}

function NotifyForm({ platform, source }: { platform: AppPlatform; source: string }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState<ReactNode>('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [alreadyOnList, setAlreadyOnList] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValidContact(value)) {
      setError('Please enter a 10-digit mobile number or a valid email.')
      return
    }
    setError('')
    setStatus('sending')
    try {
      const repeat = await submitAppWaitlist({
        contact: value.trim(),
        contactType: value.includes('@') ? 'email' : 'phone',
        platform,
        source,
      })
      setAlreadyOnList(repeat)
      setStatus('done')
    } catch (err) {
      setStatus('idle')
      if (isRateLimited(err)) {
        setError('Too many tries in a short time. Please wait a minute and try again.')
        return
      }
      setError(
        <>
          We couldn’t save your details just now. Please try again later, or email us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="whitespace-nowrap !text-partner underline">
            {CONTACT_EMAIL}
          </a>
          .
        </>,
      )
    }
  }

  if (status === 'done') {
    return (
      <div className="flex items-start gap-3 rounded-[16px] border border-verified-pill-border bg-verified-pill px-4 py-3.5" role="status">
        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-verified text-white">
          <FiCheck className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <p className="text-[15px] font-bold text-ink">{alreadyOnList ? 'You’re already on the list.' : 'You’re on the list!'}</p>
          <p className="mt-0.5 text-[15px] leading-snug text-ink/75">We’ll message you the day you can order.</p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor="app-notify-contact" className="block text-balance text-[16px] leading-relaxed text-ink/80">
        Leave your number or email. We’ll message you the day you can order.
      </label>
      <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
        <input
          id="app-notify-contact"
          type="text"
          inputMode="email"
          autoComplete="email"
          placeholder="Mobile number or email"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            if (error) setError('')
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'app-notify-error' : 'app-notify-hint'}
          className={clsx(
            // 16px text: iPhones zoom the whole page in on any smaller field.
            'h-[54px] w-full shrink-0 rounded-2xl border bg-white px-4 text-[16px] text-ink placeholder:text-ink/50 outline-none transition focus:border-verified focus:ring-4 focus:ring-verified/15 sm:w-auto sm:flex-1 sm:shrink',
            error ? 'border-partner' : 'border-ink/15',
          )}
        />
        <Button type="submit" variant="none" disabled={status === 'sending'} className="h-[54px] shrink-0 whitespace-nowrap !rounded-2xl bg-partner px-7 !text-[16px] !font-bold !text-white shadow-btn-partner-sm hover:bg-partner-hover">
          {status === 'sending' ? 'Saving…' : 'Notify me'}
        </Button>
      </div>
      {error ? (
        <p id="app-notify-error" className="mt-2.5 text-[14px] font-semibold text-partner" role="alert">
          {error}
        </p>
      ) : (
        <p id="app-notify-hint" className="mt-2.5 text-[14px] text-ink/70">
          Only for this message. No spam.
        </p>
      )}
    </form>
  )
}

function QrCard() {
  return (
    <div className="flex flex-col items-center">
      <div className="relative rounded-[22px] border border-border-card bg-white p-4 shadow-[0_18px_40px_-18px_rgba(42,31,24,0.35)]">
        <Image src={appQr} alt="QR code to get the Mother Bhojan app" width={176} height={176} className="h-44 w-44" unoptimized />
        <span className="absolute left-1/2 top-1/2 inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[12px] bg-white p-1.5 shadow-sm">
          <Image src={mLogo} alt="" width={36} height={36} className="h-9 w-9" />
        </span>
      </div>
      <p className="mt-4 text-center text-[14px] font-bold text-ink">Scan with your phone camera</p>
      <p className="mt-1 text-center text-[14px] leading-snug text-ink/70">
        Opens the right store for your phone
      </p>
    </div>
  )
}

type AppDownloadContentProps = {
  platform: AppPlatform
  source: string
  /** Show the QR column (desktop). */
  showQr: boolean
  headingId?: string
  /** The /app page has no other title, so it uses h1. */
  headingAs?: 'h1' | 'h2'
}

/**
 * Shared body for the download popup, mobile sheet and the /app page.
 * Before launch: says so first, then the notify form. After launch: store buttons and the QR.
 */
export default function AppDownloadContent({ platform, source, showQr, headingId, headingAs: Heading = 'h2' }: AppDownloadContentProps) {
  const live = isAppLive()
  // Phones: their own store first. Desktop: both.
  const stores: StoreKey[] = platform === 'android' ? ['android', 'ios'] : ['ios', 'android']

  const badges = (
    <div className="flex flex-col gap-3 min-[360px]:flex-row">
      {stores.map((s) => (
        <StoreBadge key={s} store={s} compact={!showQr} />
      ))}
    </div>
  )

  return (
    <div className={clsx('grid gap-8', showQr && 'md:grid-cols-[1fr_auto] md:items-center md:gap-10')}>
      <div className="min-w-0">
        <p className="pr-12 text-[14px] font-semibold uppercase tracking-[0.2em] text-verified-text max-[359px]:tracking-[0.12em]">Mother Bhojan app</p>

        <Heading
          id={headingId}
          className="mt-3 text-[28px] font-semibold leading-[1.15] text-ink sm:text-[34px] [@media(max-height:700px)]:mt-2 [@media(max-height:700px)]:text-[26px]"
        >
          {live ? (
            <>
              Home food, <span className="text-partner">one tap away.</span>
            </>
          ) : (
            <>
              We’re opening soon <span className="whitespace-nowrap text-partner">in Mohali.</span>
            </>
          )}
        </Heading>

        {live ? (
          <div className="mt-6">{badges}</div>
        ) : (
          <div className="mt-5 [@media(max-height:700px)]:mt-4">
            <NotifyForm platform={platform} source={source} />
          </div>
        )}

        <ul className="mt-6 space-y-2.5 border-t border-border-card pt-6 [@media(max-height:700px)]:mt-4 [@media(max-height:700px)]:space-y-1.5 [@media(max-height:700px)]:pt-4">
          {BENEFITS.map((b) => (
            <li key={b} className="flex items-start gap-2.5 text-[15px] leading-snug text-ink/80">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-verified-pill text-verified-text">
                <FiCheck className="h-3 w-3" strokeWidth={3} aria-hidden />
              </span>
              {b}
            </li>
          ))}
        </ul>

        {!live ? <div className="mt-6 [@media(max-height:700px)]:mt-4">{badges}</div> : null}
      </div>

      {showQr ? (
        <div className="hidden md:block">
          <QrCard />
        </div>
      ) : null}
    </div>
  )
}
