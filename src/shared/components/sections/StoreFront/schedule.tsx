'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'framer-motion'
import { LuArrowRight, LuCalendarDays, LuClock, LuX } from 'react-icons/lu'
import { useAppDownload } from '@/providers/AppDownloadProvider'

/**
 * Store schedule: "View Schedule" / "View delivery slots" opens the cook's
 * cooking schedule for the next 7 days; "Next" then opens the app download
 * popup (pre-ordering happens in the app). Nothing is booked on the website.
 */

/** Weekly template: index 0 = Sunday … 6 = Saturday; empty list = kitchen closed. */
export type WeeklySchedule = [string[], string[], string[], string[], string[], string[], string[]]

const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/**
 * First cooking slot from tomorrow on (pre-orders are for a later day), e.g.
 * { date: 'Thu, 18 Dec', slot: 'Lunch · 12:30–2:30 PM' }. Null when nothing is open this week.
 * Uses the visitor's clock, so call it after mount (not during server render).
 */
export function nextPreorderSlot(schedule: WeeklySchedule): { label: string; date: string; slot: string } | null {
  const day = nextSevenDays(schedule)
    .slice(1)
    .find((d) => d.slots.length > 0)
  return day ? { label: day.label, date: day.date, slot: day.slots[0] } : null
}

/**
 * Start of a slot in minutes after midnight, from text like "Lunch · 12:30–2:30 PM".
 * When only the end has AM/PM, the start shares it unless it would come after the end
 * ("11:30–1:30 PM" starts at 11:30 AM). Null when the text has no time range.
 */
function slotStartMinutes(slot: string): number | null {
  const m = slot.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?\s*[–-]\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i)
  if (!m) return null
  const toMinutes = (h: number, min: number, pm: boolean) => ((h % 12) + (pm ? 12 : 0)) * 60 + min
  const endPm = m[6].toUpperCase() === 'PM'
  const end = toMinutes(Number(m[4]), Number(m[5]), endPm)
  if (m[3]) return toMinutes(Number(m[1]), Number(m[2]), m[3].toUpperCase() === 'PM')
  const sameHalf = toMinutes(Number(m[1]), Number(m[2]), endPm)
  return sameHalf <= end ? sameHalf : toMinutes(Number(m[1]), Number(m[2]), !endPm)
}

function nextSevenDays(schedule: WeeklySchedule) {
  const out: { key: string; label: string; date: string; slots: string[]; passed: string[] }[] = []
  const today = new Date()
  const nowMinutes = today.getHours() * 60 + today.getMinutes()
  for (let i = 0; i < 7; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i)
    const slots = schedule[d.getDay()]
    out.push({
      key: d.toISOString().slice(0, 10),
      label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAY[d.getDay()],
      date: `${DAY[d.getDay()].slice(0, 3)}, ${d.getDate()} ${MONTH[d.getMonth()]}`,
      slots,
      // Today's slots that have already started can no longer be picked.
      passed: i === 0 ? slots.filter((s) => (slotStartMinutes(s) ?? Infinity) <= nowMinutes) : [],
    })
  }
  return out
}

export function ScheduleModal({
  open,
  onClose,
  cookName,
  schedule,
}: {
  open: boolean
  onClose: () => void
  /** e.g. "Kiran" — used in the title. */
  cookName: string
  /** Missing → the schedule is only available in the app. */
  schedule?: WeeklySchedule
}) {
  const { openDownload } = useAppDownload()
  const days = useMemo(() => (open && schedule ? nextSevenDays(schedule) : []), [open, schedule])
  const [picked, setPicked] = useState<string | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    setPicked(null)
    // Move focus into the dialog, and back to the button that opened it on close.
    const opener = document.activeElement as HTMLElement | null
    const raf = requestAnimationFrame(() => panelRef.current?.focus({ preventScroll: true }))
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      opener?.focus({ preventScroll: true })
    }
  }, [open, onClose])

  const next = () => {
    onClose()
    openDownload('store-schedule-next')
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="schedule"
          className="fixed inset-0 z-[120] flex items-end justify-center bg-black/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="schedule-title"
            className="flex max-h-[88vh] w-full max-w-[520px] flex-col overflow-hidden rounded-t-[26px] bg-white font-jakarta text-ink shadow-2xl outline-none sm:rounded-[26px]"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-ink/8 px-6 pb-4 pt-5">
              <div>
                <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-verified-text">
                  <LuCalendarDays className="h-4 w-4" aria-hidden /> Cooking schedule
                </p>
                <h2 id="schedule-title" className="mt-1 text-[21px] font-bold leading-tight">
                  When {cookName} cooks
                </h2>
                {schedule ? <p className="mt-0.5 text-[14px] text-ink/75">Next 7 days · pick a slot to pre-order</p> : null}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close schedule"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface transition hover:bg-border-subtle"
              >
                <LuX className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {schedule ? (
                <ul className="space-y-2.5">
                  {days.map((d) => (
                    <li
                      key={d.key}
                      className={clsx('rounded-[16px] p-3.5 ring-1', d.slots.length ? 'bg-paper ring-ink/6' : 'bg-surface ring-transparent')}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <p className={clsx('text-[15px] font-semibold', !d.slots.length && 'text-ink/75')}>{d.label}</p>
                        <p className="text-[14px] text-ink/75">{d.date}</p>
                      </div>
                      {d.slots.length ? (
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {d.slots.map((slot) => {
                            const id = `${d.key}|${slot}`
                            const passed = d.passed.includes(slot)
                            const on = !passed && picked === id
                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={passed}
                                onClick={() => setPicked(on ? null : id)}
                                aria-pressed={on}
                                title={passed ? 'This slot has passed' : undefined}
                                className={clsx(
                                  'inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-medium transition',
                                  passed
                                    ? 'cursor-not-allowed bg-surface text-ink/40 line-through'
                                    : on
                                      ? 'cursor-pointer bg-verified-text text-white'
                                      : 'cursor-pointer bg-white text-ink ring-1 ring-ink/10 hover:ring-verified/50',
                                )}
                              >
                                <LuClock className="h-3.5 w-3.5" aria-hidden /> {slot}
                                {passed ? <span className="sr-only"> (passed)</span> : null}
                              </button>
                            )
                          })}
                        </div>
                      ) : (
                        <p className="mt-1 text-[14px] text-ink/75">Kitchen closed</p>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-[16px] bg-paper p-5 text-center ring-1 ring-ink/6">
                  <LuCalendarDays className="mx-auto h-8 w-8 text-verified" aria-hidden />
                  <p className="mt-2 text-[15px] font-semibold">{cookName}’s schedule is in the app</p>
                  <p className="mt-1 text-[14px] text-ink/75">See the cooking days and delivery slots, and pre-order in the Mother Bhojan app.</p>
                </div>
              )}
            </div>

            <div className="border-t border-ink/8 px-6 pb-6 pt-4">
              <button
                type="button"
                onClick={next}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-partner py-3.5 text-[16px] font-bold text-white shadow-[0_12px_24px_-12px_rgba(219,26,26,0.7)] transition hover:-translate-y-0.5 hover:bg-partner-hover"
              >
                {picked ? 'Pre-order this slot in the app' : 'Pre-order in the app'}
                <LuArrowRight className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
