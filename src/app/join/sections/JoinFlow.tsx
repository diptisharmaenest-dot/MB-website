'use client'

import { useEffect, useRef, useState } from 'react'
import type { FormEvent, InputHTMLAttributes, ReactNode, Ref } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { FaApple, FaGooglePlay } from 'react-icons/fa'
import { FiArrowRight, FiCheck, FiCheckCircle, FiLock, FiPhoneCall } from 'react-icons/fi'
import { Button, RADIUS_PANEL, Section } from '@/components'
import { appQr as sampleQr, mLogo } from '@/assets/images'
import { KITCHEN_JOURNEY } from '@/app/home/data/how-it-works'
import {
  newLeadId,
  OTP_LENGTH,
  OTP_RESEND_SECONDS,
  OTP_TEST_CODE,
  OTP_TEST_MODE,
  sendMobileOtp,
  submitKitchenLead,
  verifyMobileOtp,
} from '@/features/kitchenLeads'
import { KITCHEN_APP } from '@/shared/data/app-download'
import { CONTACT_EMAIL } from '@/shared/data/contact'
import { isRateLimited } from '@/shared/lib'
import { ROUTES } from '@/shared/seo'
import JoinHero from './Hero'

/**
 * /join — one direct form (no multi-step wizard). On submit the application goes to
 * POST /api/public/kitchen-applications and the card shows
 * "The Mother Bhojan team will connect with you in the next 24 hours."
 */

/** 16px text: iPhones zoom the whole page in on any smaller field. */
const inputClass =
  'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[16px] text-ink placeholder:text-ink/50 transition-colors focus:border-verified focus:outline-none focus:ring-4 focus:ring-verified/15'

function Field({
  name,
  label,
  required = false,
  note,
  error,
  children,
}: {
  /** Field name: the note and error get ids `${name}-note` / `${name}-error` for aria-describedby. */
  name: string
  label: string
  /** Required fields get a red asterisk; the rest are tagged "Optional". */
  required?: boolean
  /** Short help line under the input. */
  note?: string
  error?: string | null
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5 text-left">
      <label className="flex flex-col gap-1.5">
        <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
          <span>
            {label}
            {required ? (
              <span className="ml-0.5 text-partner" aria-hidden>
                *
              </span>
            ) : null}
          </span>
          {!required ? (
            <span className="rounded-full bg-paper px-2 py-0.5 text-[12px] font-medium text-ink/60 ring-1 ring-ink/10">Optional</span>
          ) : null}
        </span>
        {children}
      </label>
      {note && !error ? (
        <span id={`${name}-note`} className="text-[14px] text-ink/70">
          {note}
        </span>
      ) : null}
      {error ? (
        <span id={`${name}-error`} className="text-[14px] font-medium text-partner">
          {error}
        </span>
      ) : null}
    </div>
  )
}

/** Red border when the field has an error (aria-invalid). */
function invalidClass(invalid: unknown) {
  return invalid ? '!border-partner focus:!ring-partner/15' : undefined
}

function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={clsx(inputClass, invalidClass(props['aria-invalid']), className)} />
}

type FieldName = 'full_name' | 'mobile' | 'otp' | 'pin_code' | 'family'

/** Screen order, so the first error on the page gets the focus. */
const FIELD_ORDER: FieldName[] = ['full_name', 'mobile', 'otp', 'pin_code', 'family']

/**
 * Kitchens are onboarded in Mohali (SAS Nagar) only, for now.
 * Add a PIN here when a new area opens.
 */
const SERVICE_PIN_CODES = new Set([
  '160055', // Mohali: Phase 1, Phase 6 (Sector 55, 56)
  '160059', // Mohali: Sector 59, 60
  '160062', // Mohali: Sector 63, 68, Industrial Area Phase 9
  '160071', // Mohali: Sector 71, 76
  '140307', // Mohali: Sector 111
  '140308', // Mohali: Sector 79, 80
])
const SERVICE_AREA = 'Mohali'

/** Placeholder or test entries that are not a person's name. */
const NOT_A_NAME = new Set([
  'test', 'testing', 'tester', 'demo', 'dummy', 'sample', 'example', 'name', 'fullname', 'myname', 'user', 'username',
  'admin', 'abc', 'abcd', 'abcde', 'xyz', 'xxx', 'na', 'nil', 'null', 'none', 'nothing', 'hello', 'hi', 'hey', 'unknown',
  'asdf', 'qwerty', 'chef', 'cook', 'kitchen',
])
/** Runs of neighbouring keys, a common sign of keyboard mashing. */
const KEYBOARD_RUNS = ['qwer', 'wert', 'erty', 'asdf', 'sdfg', 'dfgh', 'fghj', 'ghjk', 'hjkl', 'zxcv', 'xcvb', 'cvbn', 'vbnm']

/**
 * Checks that the name looks like a real person's name: letters only (plus space, dot, apostrophe and
 * hyphen), at least 2 letters, and none of the usual signs of a made-up entry. Returns the problem, or null.
 */
function nameError(raw: string): string | null {
  const name = raw.trim().replace(/\s+/g, ' ')
  const letters = name.replace(/[^A-Za-z]/g, '')
  if (/[^A-Za-z .'-]/.test(name)) return 'The name can contain letters only, without numbers or symbols.'
  if (letters.length < 2) return 'Please enter the full name.'
  if (!/^[A-Za-z]/.test(name) || /[.'-]{2,}/.test(name)) return 'Please enter a valid name.'
  const lower = letters.toLowerCase()
  const words = name.toLowerCase().split(/[ .'-]+/).filter(Boolean)
  const looksFake =
    NOT_A_NAME.has(lower) ||
    words.every((w) => NOT_A_NAME.has(w)) ||
    /(.)\1\1/.test(lower) || // the same letter 3 times in a row: "aaa"
    !/[aeiouy]/.test(lower) || // no vowel at all: "xkcd"
    /[^aeiouy]{5,}/.test(lower) || // 5 consonants in a row: "bcdfg"
    words.some((w) => w.length >= 4 && !/[aeiouy]/.test(w)) ||
    KEYBOARD_RUNS.some((run) => lower.includes(run))
  return looksFake ? 'Please enter a real name, as it appears on an ID.' : null
}

function validate(
  get: (key: string) => string,
  family: YesNo | null,
  verifiedMobile: string | null,
): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {}
  const nameProblem = nameError(get('full_name'))
  if (nameProblem) errors.full_name = nameProblem
  const mobile = normaliseMobile(get('mobile'))
  if (!mobile) errors.mobile = 'Enter a valid 10-digit mobile number (starting 6, 7, 8 or 9).'
  else if (mobile !== verifiedMobile) errors.otp = 'Please verify the mobile number with the OTP before submitting.'
  const pin = get('pin_code')
  if (!/^\d{6}$/.test(pin)) errors.pin_code = 'Enter a 6-digit PIN code.'
  else if (!SERVICE_PIN_CODES.has(pin)) errors.pin_code = `This PIN is outside ${SERVICE_AREA}. Applications are open only there for now.`
  if (!family) errors.family = 'Please choose Yes or No.'
  return errors
}

/** Keeps only digits as people type or paste; a pasted "+91 98765 43210" or "098765 43210" becomes 10 digits. */
function digitsOnly(input: HTMLInputElement, max: number) {
  let digits = input.value.replace(/\D/g, '')
  if (max === 10 && digits.length > 10) digits = digits.replace(/^(91|0)/, '')
  input.value = digits.slice(0, max)
}

/** Mobile input with a fixed +91 prefix and an optional control on the right (Send OTP / Verified). */
function MobileInput({ trailing, ...props }: InputHTMLAttributes<HTMLInputElement> & { trailing?: ReactNode }) {
  return (
    <span
      className={clsx(
        'flex overflow-hidden rounded-xl border bg-white transition-colors focus-within:ring-4',
        props['aria-invalid']
          ? 'border-partner focus-within:ring-partner/15'
          : 'border-ink/15 focus-within:border-verified focus-within:ring-verified/15',
      )}
    >
      <span className="flex items-center border-r border-ink/10 bg-paper px-3.5 text-[16px] font-semibold text-ink/75">+91</span>
      <input
        className="w-full min-w-0 bg-transparent px-4 py-3 text-[16px] text-ink placeholder:text-ink/50 focus:outline-none focus-visible:!outline-none"
        {...props}
      />
      {trailing ? <span className="flex shrink-0 items-center pr-1.5">{trailing}</span> : null}
    </span>
  )
}

/**
 * The OTP step under the mobile number: 6-digit code, Verify, and Resend after a short wait.
 * See features/kitchenLeads/services/otp.ts: in test mode the code is always 123456 and no SMS is sent.
 */
function OtpPanel({
  mobile,
  code,
  onCodeChange,
  onVerify,
  onResend,
  verifying,
  resendIn,
  error,
}: {
  mobile: string
  code: string
  onCodeChange: (v: string) => void
  onVerify: () => void
  onResend: () => void
  verifying: boolean
  resendIn: number
  error?: string | null
}) {
  return (
    <div className="sm:col-span-2">
      <div className={clsx('rounded-2xl border bg-paper p-4 sm:p-5', error ? 'border-partner' : 'border-border-card')}>
        <label htmlFor="otp" className="block text-[15px] font-semibold text-ink">
          Enter the 6-digit OTP
          <span className="ml-0.5 text-partner" aria-hidden>
            *
          </span>
        </label>
        <p id="otp-note" className="mt-0.5 text-[14px] text-ink/70">
          Sent by SMS to +91 {mobile.slice(0, 5)} {mobile.slice(5)}
        </p>
        <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
          <input
            id="otp"
            name="otp"
            value={code}
            onChange={(e) => onCodeChange(e.target.value.replace(/\D/g, '').slice(0, OTP_LENGTH))}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                onVerify()
              }
            }}
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="••••••"
            aria-invalid={!!error}
            aria-describedby={['otp-note', error ? 'otp-error' : ''].filter(Boolean).join(' ')}
            className={clsx(inputClass, invalidClass(error), 'text-center font-mono !text-[20px] tracking-[0.5em] sm:max-w-[220px]')}
          />
          <button
            type="button"
            onClick={onVerify}
            disabled={verifying || code.length !== OTP_LENGTH}
            className="inline-flex h-[50px] items-center justify-center rounded-xl bg-verified-text px-6 text-[15px] font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {verifying ? 'Verifying…' : 'Verify'}
          </button>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[14px]">
          {error ? (
            <span id="otp-error" className="font-medium text-partner">
              {error}
            </span>
          ) : (
            <span className="text-ink/60">Didn’t get it? Check the number above.</span>
          )}
          {resendIn > 0 ? (
            <span className="text-ink/60">Resend in {resendIn}s</span>
          ) : (
            <button type="button" onClick={onResend} className="cursor-pointer font-semibold text-verified-text underline-offset-2 hover:underline">
              Resend OTP
            </button>
          )}
        </div>
        {OTP_TEST_MODE ? (
          <p className="mt-3 rounded-lg bg-yellow/25 px-3 py-2 text-[13px] text-ink/80">
            Test mode: no SMS is sent. Use <span className="font-mono font-bold">{OTP_TEST_CODE}</span> as the OTP.
          </p>
        ) : null}
      </div>
    </div>
  )
}

type YesNo = 'yes' | 'no'

/** Required (marked *) Yes / No question as two large radio buttons. */
function YesNoQuestion({
  label,
  value,
  onChange,
  error,
  groupRef,
}: {
  label: string
  value: YesNo | null
  onChange: (v: YesNo) => void
  error?: string | null
  groupRef?: Ref<HTMLSpanElement>
}) {
  return (
    <div className="sm:col-span-2">
      <div
        className={clsx(
          'flex flex-col gap-3 rounded-2xl border bg-paper p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5',
          error ? 'border-partner' : 'border-border-card',
        )}
      >
        <span id="family-supportive-label" className="text-[15px] font-semibold leading-snug text-ink">
          {label}
          <span className="ml-0.5 text-partner" aria-hidden>
            *
          </span>
        </span>
        <span
          ref={groupRef}
          role="radiogroup"
          aria-labelledby="family-supportive-label"
          aria-required
          aria-invalid={!!error}
          aria-describedby={error ? 'family-supportive-error' : undefined}
          className="flex shrink-0 gap-2"
        >
          {(['yes', 'no'] as const).map((v) => {
            const on = value === v
            return (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onChange(v)}
                className={clsx(
                  'inline-flex min-w-[92px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-5 py-2.5 text-[15px] font-semibold transition',
                  on
                    ? v === 'yes'
                      ? 'border-verified-text bg-verified-text text-white'
                      : 'border-ink bg-ink text-white'
                    : 'border-ink/15 bg-white text-ink/80 hover:border-ink/30 hover:text-ink',
                )}
              >
                {on ? <FiCheck className="h-4 w-4" strokeWidth={3} aria-hidden /> : null}
                {v === 'yes' ? 'Yes' : 'No'}
              </button>
            )
          })}
        </span>
      </div>
      {error ? (
        <p id="family-supportive-error" className="mt-1.5 text-[14px] font-medium text-partner">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function FormGroup({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <div
      role="group"
      aria-labelledby={`join-group-${number}`}
      className={number > 1 ? 'border-t border-border-card pt-8' : undefined}
    >
      <h2 id={`join-group-${number}`} className="mb-5 flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-verified-text text-[14px] font-bold text-white">
          {number}
        </span>
        <span className="text-[18px] font-bold tracking-tight text-ink">{title}</span>
      </h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>
    </div>
  )
}

/** Indian mobile: 10 digits starting 6–9, optional +91 / 0 prefix. */
function normaliseMobile(raw: string): string | null {
  const digits = raw.replace(/[\s-]/g, '').replace(/^(\+?91|0)/, '')
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

/** Same journey as "How it works" on Home, worded for the application page. */
const NEXT_STEPS = [
  { title: 'A call within 24 hours', body: 'A Community Manager calls to learn about the cooking and the kitchen.' },
  { title: 'Home kitchen visit', body: KITCHEN_JOURNEY.steps[1].body },
  { title: 'Food tasting', body: 'The Mother Bhojan food team tastes the dishes and approves the menu.' },
  { title: 'Kitchen goes live', body: 'The kitchen opens under the chef’s own name, with our team alongside.' },
]

function WhatHappensNext() {
  return (
    <aside className={clsx(RADIUS_PANEL, 'border border-border-card bg-white p-6 sm:p-8 lg:sticky lg:top-28')}>
      <h2 className="text-[20px] font-bold tracking-tight text-ink sm:text-[22px]">What happens next</h2>
      <ol className="mt-6 space-y-6">
        {NEXT_STEPS.map((s, i) => (
          <li key={s.title} className="flex gap-3.5">
            <span
              className={clsx(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[14px] font-bold text-white',
                i % 2 === 0 ? 'bg-verified-text' : 'bg-partner',
              )}
            >
              {i + 1}
            </span>
            <span>
              <span className="block text-[16px] font-bold leading-snug text-ink">{s.title}</span>
              <span className="mt-0.5 block text-pretty text-[15px] leading-relaxed text-ink/75">{s.body}</span>
            </span>
          </li>
        ))}
      </ol>
    </aside>
  )
}

/** Shows "+91 98765 43210" for a 10-digit mobile number. */
const formatMobile = (m: string) => (m.length === 10 ? `+91 ${m.slice(0, 5)} ${m.slice(5)}` : m)

function ThankYou({
  name,
  mobile,
  leadId,
  alreadyApplied,
}: {
  name: string
  mobile: string
  leadId: string
  /** The server already had an application from this mobile; this one was not saved. */
  alreadyApplied: boolean
}) {
  const first = name.split(' ')[0]
  if (alreadyApplied) {
    return (
      <div className="flex flex-col items-center px-2 py-8 text-center sm:py-10" role="status">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-verified text-white shadow-[0_14px_30px_-12px_rgba(90,120,50,0.7)]">
          <FiPhoneCall className="h-7 w-7" aria-hidden />
        </span>
        <p className="mt-6 text-[14px] font-semibold uppercase tracking-[0.2em] text-verified-text">Already applied</p>
        <h2 className="mt-2 text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[30px]">
          We have your application{first ? `, ${first}` : ''}.
        </h2>
        <p className="mt-3 max-w-[460px] text-[16px] leading-relaxed text-ink/70">
          You’ve already applied with
          {mobile ? (
            <>
              {' '}
              <strong className="whitespace-nowrap text-ink">{formatMobile(mobile)}</strong>
            </>
          ) : (
            ' this number'
          )}
          . Our team will contact you soon, so there’s no need to apply again.
        </p>

        <KitchenAppDownload />

        <Button href={ROUTES.home} variant="partnerOutline" size="md" className="mt-8">
          Back to home
        </Button>
      </div>
    )
  }
  return (
    <div className="flex flex-col items-center px-2 py-8 text-center sm:py-10" role="status">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-verified text-white shadow-[0_14px_30px_-12px_rgba(90,120,50,0.7)]">
        <FiCheck className="h-8 w-8" strokeWidth={3} aria-hidden />
      </span>
      <p className="mt-6 text-[14px] font-semibold uppercase tracking-[0.2em] text-verified-text">Application received</p>
      <h2 className="mt-2 text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[30px]">
        Thank you{first ? `, ${first}` : ''}!
      </h2>
      <p className="mt-3 max-w-[460px] text-[16px] leading-relaxed text-ink/70">
        A Mother Bhojan Community Manager will call you within the <strong className="text-ink">next 24 hours</strong>
        {mobile ? (
          <>
            {' '}
            on <strong className="whitespace-nowrap text-ink">{formatMobile(mobile)}</strong>
          </>
        ) : null}
        .
      </p>
      <p className="mt-5 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-paper px-4 py-2 text-[14px] text-ink/75">
        <FiPhoneCall className="h-4 w-4 text-partner" aria-hidden />
        Reference <span className="font-semibold text-ink">{leadId}</span>
      </p>

      <KitchenAppDownload />

      <Button href={ROUTES.home} variant="partnerOutline" size="md" className="mt-8">
        Back to home
      </Button>
    </div>
  )
}

/** What the kitchen app does — taken from what the site already promises home chefs. */
const KITCHEN_APP_BENEFITS = [
  'Your own store: your name, your menu, your prices',
  'Receive and manage orders from families near you',
  'Sign in with the mobile number you applied with',
] as const

/**
 * Kitchen-owner app banner, styled like the customer app download popup
 * (AppDownloadContent): white, green eyebrow + yellow "Coming soon" pill,
 * benefit ticks, dark store badges and a QR card with the M logo.
 * Until `KITCHEN_APP.qr` is set the QR is a blurred sample, so nobody scans
 * their way into the wrong app.
 */
function KitchenAppDownload() {
  const live = Boolean(KITCHEN_APP.qr)
  return (
    <div className="mt-9 w-full border-t border-border-subtle pt-8 text-left">
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-verified-text">Mother Bhojan kitchen app</span>
            {!live ? (
              <span className="rounded-full bg-yellow/25 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">
                Coming soon
              </span>
            ) : null}
          </div>

          <h3 className="mt-3 text-[24px] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-[26px]">
            Your kitchen, <span className="text-partner">in your pocket.</span>
          </h3>

          <ul className="mt-4 space-y-2.5">
            {KITCHEN_APP_BENEFITS.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[15px] leading-snug text-ink/80">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-verified-pill text-verified-text">
                  <FiCheck className="h-3 w-3" strokeWidth={3} aria-hidden />
                </span>
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            <StoreBadge store="android" url={KITCHEN_APP.playStoreUrl} />
            <StoreBadge store="ios" url={KITCHEN_APP.appStoreUrl} />
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative overflow-hidden rounded-[22px] border border-border-card bg-white p-4 shadow-[0_18px_40px_-18px_rgba(42,31,24,0.35)]">
            <Image
              src={KITCHEN_APP.qr ?? sampleQr}
              alt={live ? 'QR code to download the Mother Bhojan kitchen app' : ''}
              width={160}
              height={160}
              unoptimized
              className={clsx('h-40 w-40', !live && 'opacity-35 blur-[3px]')}
            />
            <span className="absolute left-1/2 top-1/2 inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[12px] bg-white p-1.5 shadow-sm">
              <Image src={mLogo} alt="" width={36} height={36} className="h-9 w-9" />
            </span>
          </div>
          <p className="mt-4 text-center text-[14px] font-bold text-ink">Scan with your phone camera</p>
          <p className="mt-1 max-w-[200px] text-center text-[14px] leading-snug text-ink/70">
            {live ? 'Opens the right store for your phone' : 'Available when the kitchen app launches'}
          </p>
        </div>
      </div>
    </div>
  )
}

/** Same badge style as the customer app popup. */
function StoreBadge({ store, url }: { store: 'android' | 'ios'; url: string }) {
  const Icon = store === 'android' ? FaGooglePlay : FaApple
  const name = store === 'android' ? 'Google Play' : 'App Store'
  const inner = (
    <>
      <Icon className="h-5 w-5 shrink-0" aria-hidden />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[10px] font-medium tracking-wide text-white/75">
          {url ? (store === 'android' ? 'Get it on' : 'Download on the') : 'Coming soon on'}
        </span>
        <span className="mt-0.5 text-[15px] font-bold tracking-tight">{name}</span>
      </span>
    </>
  )
  const base =
    'relative inline-flex min-h-[52px] items-center gap-2.5 rounded-[12px] border border-white/10 bg-ink px-4 py-2.5 !text-white'
  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(base, 'shadow-[0_6px_16px_-6px_rgba(42,31,24,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110')}
    >
      {inner}
    </a>
  ) : (
    <span className={clsx(base, 'cursor-default opacity-55')} aria-disabled>
      {inner}
    </span>
  )
}

const JoinFlow = () => {
  const [leadId, setLeadId] = useState('')
  const [source, setSource] = useState('direct')
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [family, setFamily] = useState<YesNo | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error' | 'busy'>('idle')
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [alreadyApplied, setAlreadyApplied] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const familyRef = useRef<HTMLSpanElement>(null)
  const sendOtpRef = useRef<HTMLButtonElement>(null)

  // OTP: the number currently typed, the number a code was sent to, and the number that passed.
  const [mobileInput, setMobileInput] = useState('')
  const [otpSentTo, setOtpSentTo] = useState<string | null>(null)
  const [verifiedMobile, setVerifiedMobile] = useState<string | null>(null)
  const [otpCode, setOtpCode] = useState('')
  const [otpBusy, setOtpBusy] = useState<'sending' | 'verifying' | null>(null)
  const [resendIn, setResendIn] = useState(0)
  const typedMobile = normaliseMobile(mobileInput)
  const isVerified = !!typedMobile && typedMobile === verifiedMobile
  const otpOpen = !!typedMobile && typedMobile === otpSentTo && !isVerified

  useEffect(() => {
    if (resendIn <= 0) return
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [resendIn])

  const sendOtp = async () => {
    if (!typedMobile || otpBusy) return
    setOtpBusy('sending')
    try {
      await sendMobileOtp(typedMobile)
      setOtpSentTo(typedMobile)
      setOtpCode('')
      setResendIn(OTP_RESEND_SECONDS)
      clearError('otp')
      setTimeout(() => document.getElementById('otp')?.focus(), 50)
    } catch (err) {
      console.error('[kitchen-application] OTP not sent', err)
      setErrors((prev) => ({ ...prev, otp: 'The OTP could not be sent. Please try again.' }))
    } finally {
      setOtpBusy(null)
    }
  }

  const verifyOtp = async () => {
    if (!otpSentTo || otpCode.length !== OTP_LENGTH || otpBusy) return
    setOtpBusy('verifying')
    try {
      if (await verifyMobileOtp(otpSentTo, otpCode)) {
        setVerifiedMobile(otpSentTo)
        clearError('otp')
      } else {
        setErrors((prev) => ({ ...prev, otp: 'That OTP is incorrect. Please check and try again.' }))
      }
    } catch (err) {
      console.error('[kitchen-application] OTP not verified', err)
      setErrors((prev) => ({ ...prev, otp: 'The OTP could not be checked. Please try again.' }))
    } finally {
      setOtpBusy(null)
    }
  }

  const clearError = (key: FieldName) =>
    setErrors((prev) => {
      const next = { ...prev }
      delete next[key]
      return next
    })

  /** Shared props for a required field: its name, error state and the ids of its note and error. */
  const fieldProps = (name: FieldName, hasNote = false) => ({
    name,
    required: true,
    'aria-invalid': !!errors[name],
    'aria-describedby':
      [hasNote ? `${name}-note` : '', errors[name] ? `${name}-error` : ''].filter(Boolean).join(' ') || undefined,
  })

  useEffect(() => {
    // Id and source are browser-only (random id, ?from= in the URL), so set them after mount.
    setLeadId(newLeadId())
    setSource(new URLSearchParams(window.location.search).get('from') || 'direct')
  }, [])

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const get = (key: string) => String(data.get(key) ?? '').trim()
    setStatus('idle')
    const found = validate(get, family, verifiedMobile)
    setErrors(found)
    const first = FIELD_ORDER.find((key) => found[key])
    if (first) {
      // On phones the first problem can be far above the button, so take the person to it.
      const target =
        first === 'family'
          ? familyRef.current?.querySelector<HTMLElement>('[role="radio"]')
          : first === 'otp'
            ? ((form.elements.namedItem('otp') as HTMLElement | null) ?? sendOtpRef.current)
            : (form.elements.namedItem(first) as HTMLElement | null)
      target?.focus({ preventScroll: true })
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    const mobile = normaliseMobile(get('mobile')) ?? ''
    const pin = get('pin_code')
    setStatus('sending')
    try {
      // Address and meal capacity are no longer asked, and cuisine / signature dishes are optional.
      // The backend still expects these keys filled, so send clear placeholders the team can recognise.
      const repeat = await submitKitchenLead({
        lead_id: leadId,
        full_name: get('full_name'),
        mobile,
        address: `PIN ${pin}, Mohali`,
        pin_code: pin,
        cuisine: get('cuisine') || 'Not specified',
        orders_capacity: 'Not asked',
        family_supportive: family as YesNo,
        signature_dishes: get('signature_dishes') || 'Not specified',
        why_join: get('why_join') || undefined,
        consent: 'yes',
        source,
        submitted_at: new Date().toISOString(),
      })
      setName(get('full_name'))
      setMobile(mobile)
      setAlreadyApplied(repeat)
      setStatus('done')
      cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch (err) {
      console.error('[kitchen-application] not saved', err)
      setStatus(isRateLimited(err) ? 'busy' : 'error')
    }
  }

  return (
    <>
      <JoinHero />
      <Section id="application" aria-label="Kitchen application" flushTop className="bg-paper">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-8">
          <div
            ref={cardRef}
            className={clsx(
              RADIUS_PANEL,
              'scroll-mt-28 overflow-hidden border border-border-card bg-white p-6 shadow-[0_18px_40px_-28px_rgba(42,31,24,0.35)] sm:p-9',
            )}
          >
            {status === 'done' ? (
              <ThankYou name={name} mobile={mobile} leadId={leadId} alreadyApplied={alreadyApplied} />
            ) : (
              <form
                onSubmit={onSubmit}
                onInput={(e) => {
                  const key = (e.target as HTMLInputElement).name as FieldName
                  if (errors[key]) clearError(key)
                  if (status === 'error' || status === 'busy') setStatus('idle')
                }}
                noValidate
                className="flex flex-col gap-8"
              >
                <div className="-mx-6 -mt-6 bg-mb-verified-text px-6 py-6 text-white sm:-mx-9 sm:-mt-9 sm:px-9 sm:py-7">
                  <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-yellow">Kitchen partner application</p>
                  <h2 className="mt-1.5 text-[22px] font-bold tracking-tight !text-white sm:text-[26px]">Tell us about you</h2>
                  <p className="mt-1 text-[15px] text-white/75">
                    Takes about 2 minutes. Fields marked <span className="font-bold text-yellow">*</span> are required.
                  </p>
                </div>

                <FormGroup number={1} title="Personal details">
                  <Field name="full_name" label="Full name" required error={errors.full_name}>
                    <TextInput
                      {...fieldProps('full_name')}
                      maxLength={60}
                      placeholder="e.g. Sunita Sharma"
                      autoComplete="name"
                      autoCapitalize="words"
                      onBlur={(e) => {
                        // Check as soon as the person leaves the field, not only on submit.
                        const value = e.currentTarget.value.trim()
                        const problem = value ? nameError(value) : null
                        if (problem) setErrors((prev) => ({ ...prev, full_name: problem }))
                      }}
                    />
                  </Field>
                  <Field
                    name="mobile"
                    label="Mobile number"
                    required
                    note={isVerified ? 'Mobile number verified' : '10 digits, without +91 or 0. Verified by OTP.'}
                    error={errors.mobile}
                  >
                    <MobileInput
                      {...fieldProps('mobile', true)}
                      type="tel"
                      inputMode="numeric"
                      pattern="[6-9][0-9]{9}"
                      autoComplete="tel-national"
                      placeholder="9876543210"
                      onInput={(e) => {
                        digitsOnly(e.currentTarget, 10)
                        setMobileInput(e.currentTarget.value)
                      }}
                      trailing={
                        isVerified ? (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-verified/10 px-2.5 py-1.5 text-[14px] font-bold text-verified-text">
                            <FiCheckCircle className="h-4 w-4" aria-hidden />
                            Verified
                          </span>
                        ) : otpOpen ? (
                          <span className="whitespace-nowrap px-2.5 text-[13px] font-semibold text-verified-text">OTP sent</span>
                        ) : (
                          // Always shown so the step is clear; it turns active once a valid 10-digit number is typed.
                          <button
                            ref={sendOtpRef}
                            type="button"
                            onClick={sendOtp}
                            disabled={!typedMobile || otpBusy === 'sending'}
                            title={typedMobile ? undefined : 'Enter a valid 10-digit mobile number first'}
                            className="cursor-pointer whitespace-nowrap rounded-lg bg-partner px-3.5 py-2 text-[14px] font-bold text-white shadow-sm transition hover:bg-partner-hover disabled:cursor-not-allowed disabled:bg-ink/15 disabled:text-ink/50 disabled:shadow-none"
                          >
                            {otpBusy === 'sending' ? 'Sending…' : 'Send OTP'}
                          </button>
                        )
                      }
                    />
                  </Field>
                  {otpOpen ? (
                    <OtpPanel
                      mobile={otpSentTo ?? ''}
                      code={otpCode}
                      onCodeChange={setOtpCode}
                      onVerify={verifyOtp}
                      onResend={sendOtp}
                      verifying={otpBusy === 'verifying'}
                      resendIn={resendIn}
                      error={errors.otp}
                    />
                  ) : errors.otp && !isVerified ? (
                    <p id="otp-error" role="alert" className="text-[14px] font-medium text-partner sm:col-span-2">
                      {errors.otp}
                    </p>
                  ) : null}
                  <div className="sm:col-span-2">
                    <Field
                      name="pin_code"
                      label="PIN code"
                      required
                      note={`Applications are currently open in ${SERVICE_AREA} only.`}
                      error={errors.pin_code}
                    >
                      <TextInput
                        {...fieldProps('pin_code', true)}
                        placeholder="e.g. 160055"
                        inputMode="numeric"
                        pattern="[0-9]{6}"
                        autoComplete="postal-code"
                        onInput={(e) => digitsOnly(e.currentTarget, 6)}
                        className="sm:max-w-[calc(50%-10px)]"
                      />
                    </Field>
                  </div>
                </FormGroup>

                <FormGroup number={2} title="Kitchen details">
                  <div className="sm:col-span-2">
                    <Field name="cuisine" label="Speciality cuisine">
                      <TextInput name="cuisine" maxLength={200} placeholder="e.g. Punjabi, South Indian, Continental" />
                    </Field>
                  </div>
                  <YesNoQuestion
                    label="Is the family supportive of running a home kitchen?"
                    value={family}
                    onChange={(v) => {
                      setFamily(v)
                      clearError('family')
                    }}
                    error={errors.family}
                    groupRef={familyRef}
                  />
                  <div className="sm:col-span-2">
                    <Field name="signature_dishes" label="Signature dishes">
                      <TextInput name="signature_dishes" maxLength={500} placeholder="e.g. Dal makhani, Rajma chawal" />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field name="why_join" label="Additional information">
                      <textarea
                        name="why_join"
                        rows={3}
                        maxLength={2000}
                        placeholder="e.g. cooking experience, days and times available to cook"
                        className={inputClass}
                      />
                    </Field>
                  </div>
                </FormGroup>

                <div className="flex flex-col gap-4 border-t border-border-card pt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                  <p className="flex items-start gap-2.5 text-pretty text-[14px] leading-relaxed text-ink/75">
                    <FiLock className="mt-1 h-4 w-4 shrink-0" aria-hidden />
                    By applying, you agree that Mother Bhojan may call about this application. The details are used only for this purpose.
                  </p>
                  <Button
                    type="submit"
                    variant="none"
                    disabled={status === 'sending'}
                    className="h-[54px] w-full shrink-0 whitespace-nowrap !rounded-2xl bg-partner px-8 !text-[16px] !font-bold !text-white shadow-btn-partner-sm hover:bg-partner-hover sm:w-auto"
                  >
                    {status === 'sending' ? 'Sending…' : 'Submit application'}
                    <FiArrowRight className="h-4 w-4" aria-hidden />
                  </Button>
                </div>

                {status === 'busy' ? (
                  <p role="alert" className="rounded-xl bg-partner/10 px-4 py-3 text-[15px] font-semibold text-partner">
                    Too many tries in a short time. Please wait a minute and submit again.
                  </p>
                ) : null}
                {status === 'error' ? (
                  <p role="alert" className="rounded-xl bg-partner/10 px-4 py-3 text-[15px] font-semibold text-partner">
                    The application was not sent. Please try again in a moment, or email us at{' '}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="!text-partner underline">
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                ) : null}
              </form>
            )}
          </div>

          <WhatHappensNext />
        </div>
      </Section>
    </>
  )
}

export default JoinFlow
