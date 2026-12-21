'use client'

import { useId, useState, type FormEvent } from 'react'
import { LuBell, LuCheck } from 'react-icons/lu'
import { detectPlatform, isValidContact } from '@/shared/data/app-download'
import { submitAppWaitlist } from '@/features/appDownload/services/app-waitlist.api'
import { isRateLimited } from '@/shared/lib'

/**
 * "Get notified about new dishes" — asks for a mobile number or email.
 * Uses the same waitlist service as the app popup (POST /api/public/app-waitlist).
 */
export function StoreNotifyForm({ cookName, source }: { cookName: string; source: string }) {
  const id = useId()
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [alreadyOnList, setAlreadyOnList] = useState(false)
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const v = value.trim()
    if (!isValidContact(v)) {
      setError('Enter a 10-digit mobile number or an email address.')
      return
    }
    setError('')
    setBusy(true)
    try {
      const repeat = await submitAppWaitlist({
        contact: v,
        contactType: v.includes('@') ? 'email' : 'phone',
        platform: detectPlatform(navigator.userAgent),
        source,
      })
      setAlreadyOnList(repeat)
      setDone(true)
    } catch (err) {
      setError(
        isRateLimited(err)
          ? 'Too many tries in a short time. Please wait a minute and try again.'
          : 'We couldn’t save your details just now. Please try again later.',
      )
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <p className="mt-2 flex items-start gap-2 rounded-xl bg-verified-pill px-3 py-2.5 text-[14px] font-medium text-verified-text">
        <LuCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        {alreadyOnList ? 'You’re already on the list.' : 'Thanks!'} We’ll let you know when {cookName} adds new dishes.
      </p>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="mt-2 space-y-2">
      <label htmlFor={id} className="sr-only">
        Mobile number or email
      </label>
      <input
        id={id}
        type="text"
        inputMode="email"
        autoComplete="email"
        value={value}
        onChange={(e) => {
          setValue(e.target.value)
          if (error) setError('')
        }}
        placeholder="Mobile number or email"
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className="w-full rounded-xl border border-ink/12 bg-white px-3 py-2.5 text-[16px] text-ink outline-none transition placeholder:text-ink/50 focus:border-verified focus:ring-2 focus:ring-verified/20"
      />
      {error ? (
        <p id={`${id}-err`} className="text-[13px] text-partner">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={busy}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink py-2.5 text-[14px] font-semibold text-white transition hover:bg-ink/90 disabled:opacity-60"
      >
        <LuBell className="h-4 w-4" aria-hidden /> {busy ? 'Saving…' : 'Notify me'}
      </button>
      <p className="text-[13px] leading-snug text-ink/75">Only used to tell you about new dishes. No spam.</p>
    </form>
  )
}
