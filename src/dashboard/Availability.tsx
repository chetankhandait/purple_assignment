import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Calendar, CaretDown, CaretLeft, CaretRight, Check, Globe, Shield, Warning } from '../icons'
import { BOOKED_LATER } from './data'
import { useDashboard } from './store'
import { DarkButton, GhostButton, Modal, Toast } from './ui'
import {
  DAYS, INITIAL_WEEK, MONTHS, blocksEqual, daysBetween, fmt, fmtBlock, fmtDate, key, overlaps, parse,
  type Block, type DateKey, type Day, type Week,
} from './time'

type TimeOff = { id: string; start: DateKey; end: DateKey; note: string }
type Rules = { gap: string; notice: string; ahead: string }
const RECOMMENDED: Rules = { gap: '15 min', notice: '24 hours', ahead: '30 days ahead' }
const RULE_OPTIONS: Record<keyof Rules, string[]> = {
  gap: ['No break', '5 min', '10 min', '15 min', '30 min'],
  notice: ['2 hours', '12 hours', '24 hours', '48 hours'],
  ahead: ['7 days ahead', '14 days ahead', '30 days ahead', '60 days ahead'],
}
type Saved = { week: Week; timeOff: TimeOff[]; rules: Rules }
const SAVED_KEY = 'creators-availability'
/** Figma C27 greys out the current week (Oct 1–11), so time off can be added from the following Monday. */
const FIRST_BOOKABLE_OFF: DateKey = '2026-10-12'
const INITIAL: Saved = { week: INITIAL_WEEK, timeOff: [{ id: 't1', start: '2026-10-15', end: '2026-10-18', note: 'Travelling' }], rules: RECOMMENDED }

const loadSaved = (): Saved => {
  try { const raw = sessionStorage.getItem(SAVED_KEY); return raw ? JSON.parse(raw) : INITIAL } catch { return INITIAL }
}

type Pending = { kind: 'leave'; to: string } | { kind: 'tab' } | null

export function Availability() {
  const { pathname } = useLocation()
  const tab: 'availability' | 'pricing' = pathname.endsWith('/pricing') ? 'pricing' : 'availability'
  const { go, setGuard, update } = useDashboard()

  const [saved, setSaved] = useState<Saved>(loadSaved)
  const [week, setWeek] = useState<Week>(saved.week)
  const [timeOff, setTimeOff] = useState<TimeOff[]>(saved.timeOff)
  const [rules, setRules] = useState<Rules>(saved.rules)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [pending, setPending] = useState<Pending>(null)
  const [addingDays, setAddingDays] = useState(false)
  const toastTimer = useRef<number | undefined>(undefined)

  const weekDirty = useMemo(() => DAYS.some((d) => week[d].on !== saved.week[d].on || !blocksEqual(week[d].blocks, saved.week[d].blocks)), [week, saved])
  const dirty = weekDirty || JSON.stringify(timeOff) !== JSON.stringify(saved.timeOff) || JSON.stringify(rules) !== JSON.stringify(saved.rules)

  // Block in-app navigation (sidebar, back link) and tab close while there are unsaved edits.
  useEffect(() => {
    setGuard(dirty ? (to) => { if (to === pathname) return false; setPending({ kind: 'leave', to }); return true } : null)
    return () => setGuard(null)
  }, [dirty, pathname, setGuard])
  useEffect(() => {
    if (!dirty) return
    const h = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [dirty])
  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const flash = (t: string) => {
    window.clearTimeout(toastTimer.current)
    setToast(t)
    toastTimer.current = window.setTimeout(() => setToast(null), 4000)
  }

  const save = useCallback((after?: () => void) => {
    setSaving(true)
    window.setTimeout(() => {
      const next = { week, timeOff, rules }
      sessionStorage.setItem(SAVED_KEY, JSON.stringify(next))
      setSaved(next)
      setSaving(false)
      update({ setupDone: true })
      if (after) after()
      else flash('Availability saved · Your booked calls stay as they are')
    }, 900)
  }, [week, timeOff, rules, update])

  const discard = () => { setWeek(saved.week); setTimeOff(saved.timeOff); setRules(saved.rules) }
  const switchTab = (t: 'availability' | 'pricing') => {
    if (t === tab) return
    if (t === 'pricing' && dirty) return setPending({ kind: 'tab' })
    go(t === 'pricing' ? '/dashboard/bookings/pricing' : '/dashboard/bookings/availability')
  }
  const leaveTo = (to: string) => { setGuard(null); go(to) }

  return (
    <div className="flex flex-col gap-6 px-10 pt-7 pb-28">
      <button onClick={() => go('/dashboard/bookings')} className="flex w-fit items-center gap-1.5 text-[13px] font-medium leading-[17px] text-muted hover:text-ink">
        <ArrowLeft size={14} />Bookings
      </button>
      <header className="flex items-center gap-3">
        <div className="flex flex-1 flex-col gap-1.5">
          <h1 className="text-[24px] font-semibold leading-[31px] text-ink">Availability &amp; pricing</h1>
          <p className="text-[14px] leading-[18px] text-muted">Set when people can book you, and what your calls cost.</p>
        </div>
        {tab === 'availability' && (
          <>
            <button className="flex h-[39px] items-center gap-2 rounded-[10px] border border-line bg-white px-3.5 text-[13px] font-medium leading-[17px] text-ink-2">
              <Globe size={14} />Asia/Kolkata (IST)<CaretDown size={12} />
            </button>
            <button
              onClick={() => save()}
              disabled={!dirty || saving}
              className={`h-10 min-w-[146px] rounded-[10px] px-[18px] text-[14px] font-semibold leading-[18px] transition-colors ${
                saving ? 'bg-ink-2 text-white' : dirty ? 'bg-ink text-white hover:bg-[#2b2a32]' : 'bg-[#eceae7] text-[#a09fa8]'
              }`}
            >
              {saving ? 'Saving…' : 'Save availability'}
            </button>
          </>
        )}
      </header>

      <div role="tablist" aria-label="Section" className="flex w-fit gap-1 rounded-xl border border-line bg-white p-1">
        {(['availability', 'pricing'] as const).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => switchTab(t)}
            className={`h-9 rounded-[9px] px-[18px] text-[14px] leading-[18px] ${tab === t ? 'bg-ink font-semibold text-white' : 'font-medium text-muted hover:text-ink'} ${t === 'availability' ? 'w-[134px]' : 'w-[105px]'}`}
          >
            {t === 'availability' ? 'Availability' : 'Pricing'}
          </button>
        ))}
      </div>

      {tab === 'availability' ? (
        <div className="flex gap-6 max-[1180px]:flex-col">
          <div className="min-w-0 max-w-[716px] flex-1">
            <WeeklyHours week={week} setWeek={setWeek} />
          </div>
          <div className="flex w-[360px] shrink-0 flex-col gap-4 max-[1180px]:w-full max-[1180px]:max-w-[716px]">
            <UnavailableCard items={timeOff} onRemove={(id) => setTimeOff(timeOff.filter((t) => t.id !== id))} onAdd={() => setAddingDays(true)} />
            <RulesCard rules={rules} setRules={setRules} />
            <section className="flex flex-col gap-2.5 rounded-[14px] border border-line p-5">
              <h2 className="text-[15px] font-semibold leading-5 text-ink">Barter collaborations</h2>
              <p className="text-[12px] leading-4 text-muted">Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.</p>
              <span className="flex items-center gap-2 text-[13px] font-semibold leading-[17px] text-ink"><span className="size-2 shrink-0 rounded-full bg-ink" />Available to you — under 10,000 Instagram followers</span>
              <p className="text-[12px] leading-4 text-muted">AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.</p>
            </section>
          </div>
        </div>
      ) : (
        <Pricing />
      )}

      <BookingLink onCopied={() => flash('Booking link copied')} />

      {addingDays && (
        <AddDaysModal
          existing={timeOff}
          onClose={() => setAddingDays(false)}
          onAdd={(t) => { setTimeOff([...timeOff, t].sort((a, b) => a.start.localeCompare(b.start))); setAddingDays(false) }}
        />
      )}
      {pending && (
        <UnsavedModal
          tab={pending.kind === 'tab'}
          what={weekDirty ? 'weekly hours' : 'availability'}
          saving={saving}
          onClose={() => setPending(null)}
          onDiscard={() => {
            const p = pending
            discard()
            setPending(null)
            if (p.kind === 'leave') leaveTo(p.to)
            else leaveTo('/dashboard/bookings/pricing')
          }}
          onSave={() => {
            const p = pending
            save(() => {
              setPending(null)
              if (p.kind === 'leave') leaveTo(p.to)
              else { leaveTo('/dashboard/bookings/pricing'); flash('Availability saved · Your booked calls stay as they are') }
            })
          }}
        />
      )}
      {toast && <Toast tone={toast.startsWith('Availability') ? '#2e9260' : '#18171d'}>{toast}</Toast>}
    </div>
  )
}

/* ───────────────────────── Weekly hours (C5, C25, C26, C26b) ───────────────────────── */
const STEP = 30
const ALL_TIMES = Array.from({ length: (24 * 60) / STEP }, (_, i) => i * STEP)

function WeeklyHours({ week, setWeek }: { week: Week; setWeek: (w: Week) => void }) {
  const [editing, setEditing] = useState<{ day: Day; block: Block } | null>(null)
  const [copyFrom, setCopyFrom] = useState<Day | null>(null)

  const setDay = (d: Day, v: Partial<Week[Day]>) => setWeek({ ...week, [d]: { ...week[d], ...v } })
  const startAdd = (d: Day) => {
    const blocks = week[d].blocks
    const last = blocks.length ? Math.max(...blocks.map((b) => b[1])) : 540
    const start = Math.min(last + 60, 22 * 60)
    setEditing({ day: d, block: [start, Math.min(start + 120, 23 * 60 + 30)] })
    setCopyFrom(null)
  }
  const commit = () => {
    if (!editing) return
    const { day, block } = editing
    const blocks = [...week[day].blocks, block].sort((a, b) => a[0] - b[0])
    setDay(day, { on: true, blocks })
    setEditing(null)
  }

  return (
    <section className="flex flex-col gap-[18px] rounded-[14px] border border-line p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-[16px] font-semibold leading-[21px] text-ink">Weekly hours</h2>
        <p className="text-[13px] leading-[18px] text-muted">Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent’s hours while it’s on.</p>
      </div>
      <div className="flex flex-col">
        {DAYS.map((d, i) => {
          const day = week[d]
          const isEditing = editing?.day === d
          const invalid = isEditing && (editing.block[1] <= editing.block[0] || overlaps(day.blocks, editing.block))
          return (
            <div key={d}>
              {i > 0 && <div className="h-px bg-line" />}
              <div className="relative flex min-h-[57px] items-center gap-4 py-3">
                <input
                  type="checkbox"
                  aria-label={`${d} available`}
                  checked={day.on}
                  onChange={(e) => {
                    const on = e.target.checked
                    setDay(d, { on, blocks: on && !day.blocks.length ? [[600, 1080]] : day.blocks })
                    if (!on && editing?.day === d) setEditing(null)
                  }}
                  className="peer sr-only"
                />
                <span
                  aria-hidden
                  onClick={() => (document.querySelector(`input[aria-label="${d} available"]`) as HTMLInputElement | null)?.click()}
                  className={`flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-[5px] peer-focus-visible:ring-2 peer-focus-visible:ring-ink/30 ${day.on ? 'bg-ink text-white' : 'border-[1.5px] border-[#d8d5cf] bg-white'}`}
                >
                  {day.on && <Check size={13} />}
                </span>
                <span className={`w-[100px] shrink-0 text-[14px] leading-[18px] ${day.on ? 'font-semibold text-ink' : 'font-medium text-faint'}`}>{d}</span>
                <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                  {!day.on && <span className="text-[13px] leading-[17px] text-faint">Unavailable</span>}
                  {day.on && day.blocks.map((b, bi) => (
                    <span key={bi} className="group flex h-[33px] items-center gap-2 rounded-lg border border-[#d8d5cf] bg-white px-3 text-[13px] font-medium leading-[17px] text-ink">
                      {fmtBlock(b)}
                      <button
                        aria-label={`Remove ${fmtBlock(b)} on ${d}`}
                        onClick={() => setDay(d, { blocks: day.blocks.filter((_, j) => j !== bi), on: day.blocks.length > 1 })}
                        className="-mr-1 hidden text-[11px] text-faint hover:text-ink group-hover:inline group-focus-within:inline"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                  {isEditing ? (
                    <div className="flex items-center gap-1.5 rounded-[10px] bg-[#f3f2f0] px-1.5 py-1">
                      <TimeSelect value={editing.block[0]} taken={day.blocks} onChange={(v) => setEditing({ day: d, block: [v, Math.max(editing.block[1], v + STEP)] })} autoOpen label="Start time" />
                      <span className="text-[13px] text-muted">–</span>
                      <TimeSelect value={editing.block[1]} taken={day.blocks} min={editing.block[0] + STEP} onChange={(v) => setEditing({ day: d, block: [editing.block[0], v] })} label="End time" />
                      <button aria-label="Add these hours" disabled={invalid} onClick={commit} className="flex size-7 items-center justify-center rounded-lg bg-ink text-white disabled:opacity-40"><Check size={14} /></button>
                      <button aria-label="Cancel" onClick={() => setEditing(null)} className="flex size-7 items-center justify-center rounded-lg border border-[#e6e3de] text-[11px] font-medium text-muted hover:text-ink">✕</button>
                    </div>
                  ) : (
                    day.on && (
                      <button aria-label={`Add hours on ${d}`} onClick={() => startAdd(d)} className="flex size-[30px] items-center justify-center rounded-lg border border-line text-[16px] font-medium text-ink-2 hover:bg-[#f5f6f9]">+</button>
                    )
                  )}
                </div>
                <button
                  onClick={() => { setCopyFrom(copyFrom === d ? null : d); setEditing(null) }}
                  disabled={!day.on}
                  aria-expanded={copyFrom === d}
                  className="self-center text-[12px] font-medium leading-4 text-faint hover:text-ink disabled:hover:text-faint"
                >
                  Copy
                </button>
                {copyFrom === d && (
                  <CopyPopover
                    from={d}
                    week={week}
                    onClose={() => setCopyFrom(null)}
                    onCopy={(targets) => {
                      const next = { ...week }
                      targets.forEach((t) => (next[t] = { on: true, blocks: week[d].blocks.map((b) => [...b] as Block) }))
                      setWeek(next)
                      setCopyFrom(null)
                    }}
                  />
                )}
              </div>
            </div>
          )
        })}
      </div>
      <div className="flex gap-2.5 rounded-[10px] bg-[#f5f6f9] px-3.5 py-3 text-[12px] leading-[18px] text-ink-2">
        <Shield size={14} className="mt-0.5 shrink-0" />
        Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
      </div>
    </section>
  )
}

/** C25 — time dropdown. Times inside existing blocks show "In use". */
function TimeSelect({ value, onChange, taken, min = 0, autoOpen, label }: { value: number; onChange: (v: number) => void; taken: Block[]; min?: number; autoOpen?: boolean; label: string }) {
  const [open, setOpen] = useState(!!autoOpen)
  const ref = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const down = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('mousedown', down)
    const list = listRef.current
    const sel = list?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (list && sel) list.scrollTop = sel.offsetTop - list.offsetTop - 2 * 33 // selected time sits third, as in Figma
    return () => document.removeEventListener('mousedown', down)
  }, [open])
  const inUse = (t: number) => taken.some(([s, e]) => t >= s && t < e)
  return (
    <div ref={ref} className="relative">
      <button
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex h-[34px] w-[92px] items-center justify-between rounded-lg bg-white px-2.5 text-[13px] font-medium leading-[17px] text-ink ${open ? 'border-[1.5px] border-ink' : 'border border-[#e6e3de]'}`}
      >
        {fmt(value)}<CaretDown size={11} />
      </button>
      {open && (
        <div className="anim-drop absolute top-[calc(100%+40px)] left-0 z-20 w-[190px] rounded-[10px] border border-[#e6e3de] bg-white px-1.5 pt-1.5 pb-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.14)]">
          <div ref={listRef} role="listbox" aria-label={label} className="flex max-h-[198px] flex-col gap-0.5 overflow-y-auto">
            {ALL_TIMES.filter((t) => t >= min).map((t) => {
              const used = inUse(t)
              const sel = t === value
              return (
                <button
                  key={t}
                  role="option"
                  aria-selected={sel}
                  disabled={used}
                  onClick={() => { onChange(t); setOpen(false) }}
                  className={`flex h-[31px] shrink-0 items-center justify-between rounded-md px-2.5 text-left text-[13px] leading-[17px] ${sel ? 'bg-[#f3f2f0] font-semibold text-ink' : used ? 'text-[#bebdc4]' : 'text-ink hover:bg-[#f7f6f4]'}`}
                >
                  {fmt(t)}
                  {used && <span className="text-[10px] font-medium">In use</span>}
                  {sel && <Check size={12} />}
                </button>
              )
            })}
          </div>
          <div className="my-0.5 h-px bg-[#e6e3de]" />
          <p className="px-0 pt-0.5 text-[11px] leading-[14px] text-faint">Times already in your hours are greyed out.</p>
        </div>
      )}
    </div>
  )
}

/** C26 / C26b — copy one day's hours to other days. Days that already match are locked. */
function CopyPopover({ from, week, onClose, onCopy }: { from: Day; week: Week; onClose: () => void; onCopy: (to: Day[]) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const src = week[from].blocks
  const same = (d: Day) => week[d].on && blocksEqual(week[d].blocks, src)
  const others = DAYS.filter((d) => d !== from)
  const matching = others.filter(same)
  const [picked, setPicked] = useState<Day[]>(() => others.filter((d) => !same(d) && week[d].on && DAYS.indexOf(d) < 5))
  useEffect(() => {
    const down = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && !(e.target as Element).closest('[aria-expanded]') && onClose()
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('mousedown', down)
    window.addEventListener('keydown', key)
    return () => { document.removeEventListener('mousedown', down); window.removeEventListener('keydown', key) }
  }, [onClose])
  const short = (d: Day) => d.slice(0, 3)
  const list = (ds: Day[]) => (ds.length === 1 ? short(ds[0]) : ds.slice(0, -1).map(short).join(', ') + ' and ' + short(ds[ds.length - 1]))
  return (
    <div ref={ref} role="dialog" aria-label={`Copy ${from}’s hours`} className="anim-drop absolute top-[calc(50%+26px)] right-0 z-20 flex w-[280px] flex-col gap-2.5 rounded-xl border border-[#e6e3de] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.16)]">
      <h3 className="text-[14px] font-semibold leading-[18px] text-ink">Copy {from}’s hours to</h3>
      <p className="text-[12px] leading-4 text-muted">{src.map(fmtBlock).join(', ')}</p>
      {matching.length > 0 && (
        <p className="rounded-lg bg-[#f3f2f0] px-2.5 py-2 text-[12px] leading-4 text-ink-2">{list(matching)} already {matching.length === 1 ? 'has' : 'have'} these hours — nothing to copy there.</p>
      )}
      {others.map((d) => {
        const locked = same(d)
        const on = locked || picked.includes(d)
        return (
          <label key={d} className={`flex h-[26px] items-center gap-2.5 ${locked ? '' : 'cursor-pointer'}`}>
            <input type="checkbox" className="peer sr-only" checked={on} disabled={locked} onChange={() => setPicked(on ? picked.filter((x) => x !== d) : [...picked, d])} />
            <span className={`flex size-[18px] items-center justify-center rounded-[5px] peer-focus-visible:ring-2 peer-focus-visible:ring-ink/30 ${locked ? 'border border-[#d8d5cf] bg-[#f3f2f0] text-[#bebdc4]' : on ? 'bg-ink text-white' : 'border border-[#d8d5cf] bg-white'}`}>
              {on && <Check size={12} />}
            </span>
            <span className={`flex-1 text-[13px] font-medium leading-[17px] ${locked ? 'text-faint' : 'text-ink-2'}`}>{d}</span>
            {locked && <span className="text-[11px] font-medium text-faint">Same hours</span>}
            {!locked && !week[d].on && <span className="text-[11px] font-medium text-faint">Turns it on</span>}
          </label>
        )
      })}
      <p className="text-[11px] leading-[14px] text-faint">Replaces the hours on the days you pick.</p>
      <div className="flex justify-end gap-2">
        <GhostButton onClick={onClose}>Cancel</GhostButton>
        <DarkButton className="h-[33px]" disabled={!picked.length} onClick={() => onCopy(picked)}>
          {picked.length ? `Copy to ${picked.length} day${picked.length > 1 ? 's' : ''}` : 'Copy'}
        </DarkButton>
      </div>
    </div>
  )
}

/* ───────────────────────── Right column ───────────────────────── */
function UnavailableCard({ items, onRemove, onAdd }: { items: TimeOff[]; onRemove: (id: string) => void; onAdd: () => void }) {
  return (
    <section className="flex flex-col gap-3 rounded-[14px] border border-line p-5">
      <h2 className="text-[15px] font-semibold leading-5 text-ink">Unavailable days</h2>
      <p className="text-[12px] leading-4 text-muted">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
      {items.map((t) => {
        const s = parse(t.start), e = parse(t.end)
        const range = t.start === t.end ? `${s.getDate()}` : s.getMonth() === e.getMonth() ? `${s.getDate()}–${e.getDate()}` : `${s.getDate()}–${MONTHS[e.getMonth()].slice(0, 3)} ${e.getDate()}`
        return (
          <div key={t.id} className="flex items-center gap-3 rounded-[10px] bg-[#f5f6f9] px-3 py-2.5">
            <div className="flex w-11 flex-col items-center">
              <span className="text-[10px] font-semibold leading-[13px] text-faint">{MONTHS[s.getMonth()].slice(0, 3).toUpperCase()}</span>
              <span className="text-[15px] font-semibold leading-5 whitespace-nowrap text-ink">{range}</span>
            </div>
            <div className="flex flex-1 flex-col gap-0.5">
              <span className="text-[13px] font-semibold leading-[17px] text-ink">{t.note || 'Unavailable'}</span>
              <span className="text-[12px] leading-4 text-muted">Unavailable all day</span>
            </div>
            <button aria-label={`Remove ${t.note || 'unavailable days'}`} onClick={() => onRemove(t.id)} className="text-[12px] text-faint hover:text-ink">✕</button>
          </div>
        )
      })}
      <GhostButton onClick={onAdd} className="w-full">Add unavailable days</GhostButton>
    </section>
  )
}

function RulesCard({ rules, setRules }: { rules: Rules; setRules: (r: Rules) => void }) {
  const rows: [keyof Rules, string][] = [['gap', 'Break between calls'], ['notice', 'Notice before a booking'], ['ahead', 'Book up to']]
  return (
    <section className="flex flex-col gap-3.5 rounded-[14px] border border-line p-5">
      <div className="flex flex-col gap-3.5">
        <h2 className="text-[15px] font-semibold leading-5 text-ink">Booking rules</h2>
        <p className="text-[12px] leading-4 text-muted">Recommended settings — most creators keep these.</p>
      </div>
      {rows.map(([k, label]) => (
        <label key={k} className="flex h-[31px] items-center gap-2.5">
          <span className="flex-1 text-[13px] font-medium leading-[17px] text-ink-2">{label}</span>
          <span className="relative">
            <select
              value={rules[k]}
              onChange={(e) => setRules({ ...rules, [k]: e.target.value })}
              className="h-[31px] cursor-pointer appearance-none rounded-lg bg-[#f5f6f9] py-0 pr-[27px] pl-2.5 text-[13px] font-medium leading-[17px] text-ink outline-none focus-visible:ring-2 focus-visible:ring-ink/20"
            >
              {RULE_OPTIONS[k].map((o) => <option key={o}>{o}</option>)}
            </select>
            <CaretDown size={11} className="pointer-events-none absolute top-[10px] right-2.5 text-ink" />
          </span>
        </label>
      ))}
      <button onClick={() => setRules(RECOMMENDED)} className="w-fit text-[12px] font-semibold leading-4 text-ink-2 hover:text-ink">Reset to recommended</button>
    </section>
  )
}

/* ───────────────────────── C27 — Add unavailable days ───────────────────────── */
function AddDaysModal({ existing, onClose, onAdd }: { existing: TimeOff[]; onClose: () => void; onAdd: (t: TimeOff) => void }) {
  const [month, setMonth] = useState({ y: 2026, m: 9 })
  const [start, setStart] = useState<DateKey | null>(null)
  const [end, setEnd] = useState<DateKey | null>(null)
  const [note, setNote] = useState('')

  const first = new Date(month.y, month.m, 1)
  const lead = (first.getDay() + 6) % 7 // Monday-first
  const count = new Date(month.y, month.m + 1, 0).getDate()
  const cells: (number | null)[] = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)]
  while (cells.length % 7) cells.push(null)
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7))

  const blocked = (k: DateKey) => existing.find((t) => k >= t.start && k <= t.end)
  const lo = start && end ? (start < end ? start : end) : start
  const hi = start && end ? (start < end ? end : start) : start
  const pick = (k: DateKey) => {
    if (!start || end) { setStart(k); setEnd(null) }
    else setEnd(k)
  }
  const clashesExisting = lo && hi ? existing.some((t) => lo <= t.end && hi >= t.start) : false
  const affected = lo && hi ? BOOKED_LATER.filter((b) => b.date >= lo && b.date <= hi) : []
  const shownExisting = existing.filter((t) => t.start.startsWith(`${month.y}-${String(month.m + 1).padStart(2, '0')}`))
  const n = lo && hi ? daysBetween(lo, hi) : 0

  return (
    <Modal onClose={onClose} width={560} label="Add unavailable days" top={60}>
      <div className="flex flex-col gap-[18px] p-7">
        <div className="flex gap-3">
          <div className="flex flex-1 flex-col gap-1">
            <h2 className="text-[20px] font-semibold leading-[26px] text-ink">Add unavailable days</h2>
            <p className="text-[13px] leading-[17px] text-muted">Pick the days you’re not available. No one can book you on these days.</p>
          </div>
          <button aria-label="Close" onClick={onClose} className="self-start text-[15px] leading-5 text-muted hover:text-ink">✕</button>
        </div>
        <div className="flex flex-col gap-1.5 rounded-xl border border-[#e6e3de] p-4">
          <div className="flex items-center">
            <button aria-label="Previous month" disabled={month.y === 2026 && month.m === 9} onClick={() => setMonth(month.m === 0 ? { y: month.y - 1, m: 11 } : { y: month.y, m: month.m - 1 })} className="text-ink disabled:opacity-30"><CaretLeft size={14} /></button>
            <span className="flex-1 text-center text-[14px] font-semibold leading-[18px] text-ink">{MONTHS[month.m]} {month.y}</span>
            <button aria-label="Next month" onClick={() => setMonth(month.m === 11 ? { y: month.y + 1, m: 0 } : { y: month.y, m: month.m + 1 })} className="text-ink"><CaretRight size={14} /></button>
          </div>
          <div className="grid grid-cols-7">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => <span key={d} className="flex h-6 items-center justify-center text-[11px] font-medium text-faint">{d}</span>)}
          </div>
          <div className="flex flex-col gap-1.5" role="grid" aria-label={`${MONTHS[month.m]} ${month.y}`}>
            {weeks.map((w, wi) => (
              <div key={wi} className="grid grid-cols-7" role="row">
                {w.map((d, di) => {
                  if (!d) return <span key={di} />
                  const k = key(month.y, month.m, d)
                  const past = k < FIRST_BOOKABLE_OFF
                  const off = blocked(k)
                  const isEdge = k === lo || k === hi
                  const inRange = lo && hi && k > lo && k < hi
                  const r = k === lo && k === hi ? 'rounded-lg' : k === lo ? 'rounded-l-lg' : k === hi ? 'rounded-r-lg' : ''
                  return (
                    <button
                      key={di}
                      role="gridcell"
                      aria-selected={!!(isEdge || inRange)}
                      aria-label={`${fmtDate(k)}${off ? `, already unavailable (${off.note})` : ''}`}
                      disabled={past || !!off}
                      onClick={() => pick(k)}
                      className={`h-9 text-[13px] leading-[17px] ${r} ${
                        isEdge ? 'bg-ink font-semibold text-white' : inRange ? 'bg-line font-semibold text-ink' : past ? 'text-[#bebdc4]' : off ? 'text-faint' : 'text-ink hover:bg-[#f5f6f9]'
                      }`}
                    >
                      {d}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
          {shownExisting.map((t) => (
            <span key={t.id} className="pt-1 text-[11px] leading-[14px] text-faint">
              {MONTHS[parse(t.start).getMonth()].slice(0, 3)} {parse(t.start).getDate()}–{parse(t.end).getDate()} is already unavailable ({t.note})
            </span>
          ))}
        </div>
        {lo && hi && (
          <div className="flex items-center gap-2 rounded-[10px] bg-[#f3f2f0] px-3 py-2.5 text-[13px] font-semibold leading-[17px] text-ink">
            <Calendar size={14} />{lo === hi ? fmtDate(lo) : `${fmtDate(lo)} – ${fmtDate(hi)}`} · {n} day{n > 1 ? 's' : ''} unavailable
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="timeoff-note" className="text-[12px] font-semibold leading-4 text-ink-2">Note for yourself (optional)</label>
          <input id="timeoff-note" value={note} maxLength={40} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Goa shoot" className="h-10 rounded-[10px] border border-[#e6e3de] px-3 text-[14px] text-ink outline-none placeholder:text-[#a09fa8] focus:border-[1.5px] focus:border-ink focus:px-[11.5px]" />
        </div>
        {affected.length > 0 && (
          <div className="flex flex-col gap-2.5 rounded-xl bg-[#fff4e5] px-4 py-3.5">
            <span className="flex items-center gap-2 text-[13px] font-semibold leading-[17px] text-[#b06810]"><Warning size={14} />{affected.length} booked call{affected.length > 1 ? 's' : ''} fall on these days</span>
            {affected.map((a) => (
              <span key={a.label} className="flex gap-2 text-[12px] leading-4 text-muted"><span className="text-[13px] font-semibold text-ink">{a.name}</span>{a.label}</span>
            ))}
            <p className="text-[13px] leading-[19px] text-[#b06810]">These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.</p>
          </div>
        )}
        {clashesExisting && <p className="text-[12px] text-[#d94848]">These dates overlap days you’ve already marked unavailable.</p>}
        <div className="flex justify-end gap-2.5">
          <GhostButton size="md" onClick={onClose}>Cancel</GhostButton>
          <DarkButton size="md" className="h-10" disabled={!lo || clashesExisting} onClick={() => lo && hi && onAdd({ id: String(Date.now()), start: lo, end: hi, note: note.trim() })}>
            Add unavailable days
          </DarkButton>
        </div>
      </div>
    </Modal>
  )
}

/* ───────────────────────── C41 / C42 — Unsaved changes ───────────────────────── */
function UnsavedModal({ tab, what, saving, onClose, onDiscard, onSave }: { tab: boolean; what: string; saving: boolean; onClose: () => void; onDiscard: () => void; onSave: () => void }) {
  return (
    <Modal onClose={onClose} width={440} label="Save changes to availability?">
      <div className="flex flex-col gap-3.5 p-6">
        <h2 className="text-[18px] font-semibold leading-[23px] text-ink">Save changes to availability?</h2>
        <p className="text-[14px] leading-[21px] text-muted">
          {tab ? `You changed your ${what}. Save them before you switch to Pricing, or they’ll be lost.` : `You changed your ${what}. If you leave now, these changes won’t be saved.`}
        </p>
        <div className="flex gap-2.5">
          <GhostButton size="md" className="flex-1" onClick={onDiscard}>Discard</GhostButton>
          <DarkButton size="md" className="h-10 flex-1" onClick={onSave} disabled={saving}>{saving ? 'Saving…' : tab ? 'Save availability' : 'Save and leave'}</DarkButton>
        </div>
        <button onClick={onClose} className="text-left text-[13px] font-semibold leading-[17px] text-ink-2 hover:text-ink">{tab ? 'Stay on Availability' : 'Keep editing'}</button>
      </div>
    </Modal>
  )
}

/* ───────────────────────── Floating booking link ───────────────────────── */
function BookingLink({ onCopied }: { onCopied: () => void }) {
  const url = 'creator.link/aisha'
  return (
    <div className="fixed right-8 bottom-6 z-20 flex items-center gap-2.5 rounded-full border border-line bg-white py-2 pr-2 pl-4 shadow-[0_8px_24px_rgba(0,0,0,0.14)]">
      <Globe size={16} className="text-ink-2" />
      <div className="flex flex-col">
        <span className="text-[11px] font-medium leading-[14px] text-muted">Your booking page</span>
        <span className="text-[13px] font-semibold leading-[17px] text-ink">{url}</span>
      </div>
      <button onClick={() => { navigator.clipboard?.writeText('https://' + url).catch(() => {}); onCopied() }} className="h-[35px] rounded-full border border-line bg-white px-3.5 text-[13px] font-semibold text-ink hover:bg-[#f7f7f9]">Copy</button>
      <a href={'https://' + url} target="_blank" rel="noreferrer" className="flex h-[33px] items-center gap-2 rounded-full bg-ink px-3.5 text-[13px] font-semibold text-white hover:bg-[#2b2a32]"><ArrowUpRight size={14} />Open</a>
    </div>
  )
}

/* ───────────────────────── Pricing tab (not in the Figma; kept minimal) ───────────────────────── */
function Pricing() {
  const [prices, setPrices] = useState({ v15: 800, v30: 1500, a15: 600, a30: 1000 })
  const rows: [keyof typeof prices, string][] = [['v15', 'Video call · 15 min'], ['v30', 'Video call · 30 min'], ['a15', 'Voice call · 15 min'], ['a30', 'Voice call · 30 min']]
  return (
    <section className="flex max-w-[716px] flex-col gap-[18px] rounded-[14px] border border-line p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-[16px] font-semibold leading-[21px] text-ink">Call prices</h2>
        <p className="text-[13px] leading-[18px] text-muted">What people pay for each call. Every request still needs your approval.</p>
      </div>
      {rows.map(([k, label], i) => (
        <div key={k}>
          {i > 0 && <div className="mb-3 h-px bg-line" />}
          <label className="flex items-center gap-4">
            <span className="flex-1 text-[14px] font-semibold text-ink">{label}</span>
            <span className="flex h-[33px] items-center gap-1 rounded-lg border border-[#d8d5cf] px-3 text-[13px] font-medium text-ink focus-within:border-[1.5px] focus-within:border-ink">
              ₹<input type="number" min={0} step={100} value={prices[k]} onChange={(e) => setPrices({ ...prices, [k]: Number(e.target.value) })} className="w-16 [appearance:textfield] bg-transparent outline-none [&::-webkit-inner-spin-button]:appearance-none" aria-label={`${label} price`} />
            </span>
          </label>
        </div>
      ))}
    </section>
  )
}
