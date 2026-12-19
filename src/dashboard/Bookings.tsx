import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Broadcast, Calendar, CaretRight, Check, Clock, Handshake, Phone, Sparkle, TrendUp, VideoCamera, Wallet } from '../icons'
import { kindLabel, rupees, type CallKind, type Request, type Upcoming } from './data'
import { useDashboard } from './store'
import { Chip, DangerButton, DarkButton, GhostButton, Modal, Toast, useEscape, useScrollLock } from './ui'

const KindIcon = ({ kind, size }: { kind: CallKind; size: number }) => (kind === 'video' ? <VideoCamera size={size} /> : <Phone size={size} />)

export function Bookings() {
  const { state } = useDashboard()
  return state.setupDone ? <Landing /> : <Intro />
}

/* ───────────────────────── C0 — First-time intro ───────────────────────── */
function Intro() {
  const { go } = useDashboard()
  return (
    <div className="flex flex-col gap-5 px-10 pt-10 pb-12">
      <header className="flex flex-col gap-1">
        <h1 className="text-[28px] font-semibold leading-9 text-ink">Bookings</h1>
        <p className="text-[14px] leading-[18px] text-muted">Get booked for 1:1 calls by fans and brands.</p>
      </header>
      <section className="relative flex h-[404px] items-center overflow-hidden rounded-[24px] bg-ink px-14 py-[52px]">
        <div className="flex max-w-[582px] flex-col gap-[18px]">
          <span className="text-[12px] font-semibold leading-4 tracking-[2px] text-[#aaa8b4]">BOOKINGS · 1:1 CALLS</span>
          <h2 className="text-[38px] font-semibold leading-[46px] text-white">Get paid for your time,<br />and let brands come to you</h2>
          <p className="max-w-[520px] text-[16px] leading-[25px] text-[#c8c7d0]">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.
          </p>
          <button onClick={() => go('/dashboard/bookings/availability')} className="flex h-12 w-fit items-center gap-2 rounded-xl bg-white px-[22px] text-[15px] font-semibold leading-5 text-ink hover:bg-[#f1f0ec]">
            Set up bookings <ArrowUpRight size={16} />
          </button>
          <span className="text-[13px] leading-[17px] text-[#9695a0]">Takes about 3 minutes. Nothing goes live until you share your link.</span>
        </div>
        {/* Visual */}
        <div className="absolute top-[52px] left-[678px] h-[300px] w-[360px] max-[1300px]:hidden" aria-hidden>
          <span className="absolute -top-[60px] left-5 size-[420px] rounded-full border-[1.5px] border-white/[0.07]" />
          <span className="absolute top-0 left-20 size-[300px] rounded-full border-[1.5px] border-white/[0.09]" />
          <span className="absolute top-[60px] left-[140px] size-[180px] rounded-full border-[1.5px] border-white/[0.12]" />
          <div className="absolute top-[70px] left-10 flex w-[265px] origin-top-left rotate-3 flex-col gap-2.5 rounded-[14px] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
            <div className="flex items-center gap-2">
              <span className="flex size-[25px] items-center justify-center rounded-full bg-[#f5f6f9] text-[9px] font-semibold text-ink-2">P</span>
              <div className="flex flex-1 flex-col">
                <span className="text-[13px] font-semibold leading-[21px] text-ink">Priya Sharma</span>
                <span className="text-[11px] leading-[14px] text-muted">Video · 30 min · Thu 4:00 PM</span>
              </div>
              <span className="text-[13px] font-semibold text-ink">₹1,500</span>
            </div>
            <div className="flex gap-1.5">
              <span className="flex h-[41px] flex-1 items-center justify-center rounded-[10px] border border-line text-[13px] font-semibold text-ink">Decline</span>
              <span className="flex h-[39px] flex-1 items-center justify-center rounded-[10px] bg-ink text-[13px] font-semibold text-white">Accept</span>
            </div>
          </div>
          <span className="absolute top-[210px] left-[150px] flex h-[26px] items-center gap-1.5 rounded-full bg-white px-2.5 text-[11px] font-semibold text-ink shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
            <Handshake size={12} />Nike wants a collab call
          </span>
        </div>
      </section>
      <section className="rounded-[20px] border border-line">
        <div className="flex items-center gap-2.5 border-b border-line px-7 py-[18px]">
          <span className="text-[12px] font-semibold leading-4 tracking-[1.6px] text-muted">GET STARTED · 2 STEPS + 2 s OPTIONAL</span>
          <span className="flex-1" />
          <span className="flex gap-1"><span className="h-1 w-7 rounded-sm bg-line" /><span className="h-1 w-7 rounded-sm bg-line" /></span>
          <span className="text-[12px] font-medium leading-4 text-muted">0 of 2 done</span>
        </div>
        <div className="grid grid-cols-2">
          <div className="flex flex-col gap-2.5 border-r border-line px-7 pt-6 pb-7">
            <span className="flex size-[30px] items-center justify-center rounded-lg bg-[#f5f6f9] text-[13px] font-semibold text-ink-2">1</span>
            <h3 className="text-[17px] font-semibold leading-[22px] text-ink">Set your hours &amp; prices</h3>
            <p className="text-[14px] leading-[21px] text-muted">Pick when people can book you and what each call costs — all on one page.</p>
            <DarkButton className="mt-1 w-fit" onClick={() => go('/dashboard/bookings/availability')}><Calendar size={14} />Set hours &amp; prices</DarkButton>
          </div>
          <div className="flex flex-col gap-2.5 px-7 pt-6 pb-7">
            <span className="flex size-[30px] items-center justify-center rounded-lg bg-[#f5f6f9] text-[13px] font-semibold text-ink-2">2</span>
            <div className="flex items-center gap-2">
              <h3 className="text-[17px] font-semibold leading-[22px] text-ink">Let AI take brand calls</h3>
              <Chip className="bg-[#f5f6f9] text-ink-2">Optional</Chip>
            </div>
            <p className="text-[14px] leading-[21px] text-muted">Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ───────────────────────── C1 — Landing ───────────────────────── */
type ToastState = { text: string; undo?: () => void } | null

function Landing() {
  const { state, update, go } = useDashboard()
  const [panel, setPanel] = useState<Request | null>(null)
  const [declining, setDeclining] = useState<Request | null>(null)
  const [toast, setToast] = useState<ToastState>(null)
  const [menuFor, setMenuFor] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)

  const flash = (t: ToastState) => {
    window.clearTimeout(timer.current)
    setToast(t)
    timer.current = window.setTimeout(() => setToast(null), 5000)
  }
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const remove = (r: Request) => {
    const before = state.requests
    update({ requests: before.filter((x) => x.id !== r.id) })
    return () => update({ requests: before })
  }
  const accept = (r: Request) => {
    const prev = { requests: state.requests, upcoming: state.upcoming }
    const [dow, rest] = r.whenShort.split(', ')
    const day = Number(rest.split(' ')[1])
    const row: Upcoming = { id: r.id, name: r.name, avatar: r.avatar, dow: dow.toUpperCase(), day, time: r.when.split(' · ')[1], kind: r.kind, minutes: r.minutes, price: r.price }
    update({ requests: prev.requests.filter((x) => x.id !== r.id), upcoming: [...prev.upcoming, row].sort((a, b) => a.day - b.day) })
    setPanel(null)
    flash({ text: `Request accepted · ${r.first} is booked for ${r.whenShort}`, undo: () => { update(prev); setToast(null) } })
  }
  const decline = (r: Request) => {
    const undo = remove(r)
    setDeclining(null)
    setPanel(null)
    flash({ text: `Request declined · ${r.first} is refunded ${rupees(r.price)}`, undo: () => { undo(); setToast(null) } })
  }

  return (
    <div className="flex flex-col gap-8 px-10 pt-8 pb-12">
      <header className="flex items-center gap-3">
        <div className="flex flex-1 flex-col gap-1.5">
          <h1 className="text-[24px] font-semibold leading-[31px] text-ink">Bookings</h1>
          <p className="text-[14px] leading-[18px] text-muted">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
        </div>
        <GhostButton size="md" className="h-[42px] text-ink" onClick={() => go('/dashboard/bookings/availability')}>
          <Calendar size={16} />Manage availability &amp; Pricing
        </GhostButton>
      </header>

      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-4 gap-6 pr-[7px] max-[1180px]:grid-cols-2">
          {['Total live streams', 'Total video calls', 'Total audio calls', 'Total bookings'].map((t) => (
            <div key={t} className="flex h-[134px] flex-col gap-5 overflow-hidden rounded-[7px] border border-[#ededed] p-2.5 pb-6">
              <div className="flex h-16 shrink-0 gap-[5px] rounded bg-[#f5f5f5] p-1.5">
                <span className="flex size-[19px] shrink-0 items-center justify-center rounded bg-[#e5deeb] text-[#613584]"><Broadcast size={15} /></span>
                <div className="flex flex-col gap-[3px]">
                  <span className="text-[15px] leading-[21px] text-[#757575]">{t}</span>
                  <span className="text-[18px] font-semibold leading-5 text-black">1,000</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-[16px] leading-[22px] text-[#339933]">
                <span className="p-0.5"><TrendUp size={17} /></span><span><span className="font-medium">+12</span> <span className="text-[#929292]">from last week</span></span>
              </div>
            </div>
          ))}
        </div>
        <div className="mr-[7px] h-px bg-[#ededed]" />
      </div>

      <div className="flex gap-6 max-[1180px]:flex-col">
        <div className="flex min-w-0 max-w-[736px] flex-1 flex-col gap-6">
          <div className="flex justify-end">
            <button className="flex items-center gap-1 text-[14px] font-medium leading-[18px] text-ink-2 hover:text-ink">Past calls <CaretRight size={12} /></button>
          </div>

          {state.requests.length > 0 && (
            <section className="flex flex-col gap-3" aria-label="Needs your response">
              <SectionHead label="NEEDS YOUR RESPONSE" count={state.requests.length} note="Unanswered requests expire after 48h, or 2h before the call" />
              {state.requests.map((r) => (
                <RequestCard key={r.id} r={r} onView={() => setPanel(r)} onDecline={() => setDeclining(r)} onAccept={() => accept(r)} />
              ))}
            </section>
          )}

          <section className="relative flex flex-col gap-3" aria-label="Upcoming">
            <SectionHead label="UPCOMING" count={state.upcoming.length} />
            {state.upcoming.length > 0 ? (
              <div className="rounded-[14px] border border-line">
                {state.upcoming.map((u, i) => (
                  <div key={u.id}>
                    {i > 0 && <div className="h-px bg-line" />}
                    <UpcomingRow u={u} phase={u.today ? state.phase : 'upcoming'} onMore={() => setMenuFor(menuFor === u.id ? null : u.id)} onJoin={() => flash({ text: `Opening the lobby for your call with ${u.name.split(' ')[0]}…` })} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-[14px] border border-dashed border-line px-5 py-8 text-center text-[13px] text-muted">No upcoming calls.</div>
            )}
            {menuFor && (
              <MoreMenu
                onClose={() => setMenuFor(null)}
                onCancelAll={() => {
                  const before = state.upcoming
                  update({ upcoming: [] })
                  setMenuFor(null)
                  flash({ text: 'All upcoming calls cancelled', undo: () => { update({ upcoming: before }); setToast(null) } })
                }}
              />
            )}
          </section>
        </div>

        <aside className="flex w-[340px] shrink-0 flex-col gap-4 max-[1180px]:order-first max-[1180px]:w-full max-[1180px]:max-w-[736px]">
          <NextCall phase={state.phase} onJoin={() => flash({ text: 'Opening the lobby for your call with Kabir…' })} />
          <div className="flex items-center gap-3 rounded-xl border border-line px-4 py-3">
            <Sparkle size={16} className="shrink-0 text-ink" />
            <p className="max-w-[201px] text-[13px] font-medium leading-[17px] text-ink">Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
            <button onClick={() => go('/dashboard/brands')} className="ml-auto flex items-center gap-1 text-[13px] font-semibold text-ink hover:underline">View all <CaretRight size={12} /></button>
          </div>
        </aside>
      </div>

      {panel && <SidePanel r={panel} onClose={() => setPanel(null)} onDecline={() => { setDeclining(panel); setPanel(null) }} onAccept={() => accept(panel)} />}
      {declining && <DeclineModal r={declining} onClose={() => setDeclining(null)} onConfirm={() => decline(declining)} onView={() => { setPanel(declining); setDeclining(null) }} />}
      {toast && <Toast action={toast.undo ? { label: 'Undo', onClick: toast.undo } : undefined}>{toast.text}</Toast>}
    </div>
  )
}

function SectionHead({ label, count, note }: { label: string; count: number; note?: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] font-semibold leading-[14px] tracking-[0.6px] text-muted">{label}</span>
      <span className="rounded-full bg-[#f5f6f9] px-[7px] py-0.5 text-[11px] font-semibold leading-[14px] text-ink">{count}</span>
      {note && <span className="ml-auto text-[12px] leading-4 text-faint">{note}</span>}
    </div>
  )
}

function RequestCard({ r, onView, onDecline, onAccept }: { r: Request; onView: () => void; onDecline: () => void; onAccept: () => void }) {
  return (
    <article className="flex flex-col gap-3.5 rounded-[14px] border border-line p-5">
      <div className="flex gap-3.5">
        <div className="flex flex-1 gap-2">
          <img src={r.avatar} alt="" className="size-6 rounded-full" />
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="text-[15px] font-semibold leading-5 text-ink">{r.name}</span>
              <Chip className="bg-white text-ink-2"><KindIcon kind={r.kind} size={12} />{kindLabel(r.kind)} · {r.minutes} min</Chip>
            </div>
            <span className="text-[13px] leading-[17px] text-muted">{r.handle} · {r.context}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className="text-[15px] font-semibold leading-5 text-ink">{rupees(r.price)}</span>
          <Chip className="bg-[#fff4e5] text-[#b06810]"><Clock size={11} />{r.respondIn}</Chip>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="flex items-center gap-1.5 text-[13px] font-medium leading-[17px] text-ink-2"><Calendar size={14} />{r.when}</span>
        {r.conflict && (
          <span className="flex w-fit items-center gap-1.5 rounded-md bg-[#f5f6f9] px-2 py-1 text-[11px] font-medium leading-[14px] text-ink-2"><Clock size={11} />{r.conflict}</span>
        )}
      </div>
      <div className="flex items-center gap-2.5">
        <button onClick={onView} className="flex items-center gap-1 text-[13px] font-medium leading-[17px] text-ink-2 hover:text-ink">View details <CaretRight size={12} /></button>
        <span className="flex-1" />
        <GhostButton onClick={onDecline}>Decline</GhostButton>
        <DarkButton className="h-[33px]" onClick={onAccept}>Accept</DarkButton>
      </div>
    </article>
  )
}

function UpcomingRow({ u, phase, onMore, onJoin }: { u: Upcoming; phase: 'upcoming' | 'join' | 'live'; onMore: () => void; onJoin: () => void }) {
  return (
    <div className="flex items-center gap-4 px-5 py-4">
      <div className={`flex size-[54px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-[10px] ${u.today ? 'bg-ink' : 'bg-[#f5f6f9]'}`}>
        <span className={`text-[10px] font-semibold leading-[13px] tracking-[0.5px] ${u.today ? 'text-[#c8c7d0]' : 'text-faint'}`}>{u.dow}</span>
        <span className={`text-[18px] font-semibold leading-[23px] ${u.today ? 'text-white' : 'text-ink'}`}>{u.day}</span>
      </div>
      <div className="flex flex-1 items-start gap-2">
        <img src={u.avatar} alt="" className="size-6 rounded-full" />
        <div className="flex flex-col gap-1">
          <span className="text-[14px] font-semibold leading-[18px] text-ink">{u.name}</span>
          <span className="flex items-center gap-2 text-[13px] leading-[17px] text-muted"><KindIcon kind={u.kind} size={13} />{u.time} · {kindLabel(u.kind)} · {u.minutes} min · {rupees(u.price)}</span>
        </div>
      </div>
      {u.today && phase === 'upcoming' && <Chip className="h-7 bg-white px-2.5 text-[12px] leading-4 text-ink-2"><Clock size={12} />Starts in 2h 15m</Chip>}
      {u.today && phase === 'join' && (
        <>
          <Chip className="h-7 bg-[#eafaf0] text-[12px] leading-4 text-[#2e9260]"><Clock size={12} />Starts in 8 min</Chip>
          <DarkButton className="h-[33px]" onClick={onJoin}><VideoCamera size={14} />Join</DarkButton>
        </>
      )}
      {u.today && phase === 'live' && (
        <>
          <Chip className="h-7 bg-[#ffebeb] text-[12px] leading-4 text-[#be2828]"><span className="size-1.5 rounded-full bg-[#d94848]" />Live</Chip>
          <DangerButton size="sm" className="h-[33px]" onClick={onJoin}><VideoCamera size={14} />Join now</DangerButton>
        </>
      )}
      {!u.today && <GhostButton>Details</GhostButton>}
      <button aria-label={`More actions for ${u.name}`} onClick={onMore} className="flex size-[34px] items-center justify-center rounded-lg text-[16px] font-bold text-ink-2 hover:bg-[#f5f6f9]">⋯</button>
    </div>
  )
}

/** C49 — "⋯" menu: one destructive action for all upcoming calls. */
function MoreMenu({ onClose, onCancelAll }: { onClose: () => void; onCancelAll: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const down = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && !(e.target as Element).closest('[aria-label^="More actions"]') && onClose()
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('mousedown', down)
    window.addEventListener('keydown', key)
    return () => { document.removeEventListener('mousedown', down); window.removeEventListener('keydown', key) }
  }, [onClose])
  return (
    <div ref={ref} role="menu" className="anim-drop absolute top-[calc(100%+20px)] left-[287px] z-10 w-[200px] rounded-xl border border-line bg-[#e5484d] p-1.5">
      <button role="menuitem" onClick={onCancelAll} className="w-full rounded-lg px-2.5 py-[9px] text-center text-[13px] font-medium leading-[17px] text-white hover:bg-white/10">
        Cancel all upcoming calls
      </button>
    </div>
  )
}

function NextCall({ phase, onJoin }: { phase: 'upcoming' | 'join' | 'live'; onJoin: () => void }) {
  const copy = {
    upcoming: { chip: 'Next call', when: 'in 2h 15m', hint: 'You can join 10 minutes before the call.' },
    join: { chip: 'Next call', when: 'in 8 min', hint: 'Check your camera and mic in the lobby before Kabir joins.' },
    live: { chip: 'Live now', when: 'Started 2 min ago', hint: 'Kabir is waiting for you.' },
  }[phase]
  return (
    <div className="flex flex-col gap-3.5 rounded-[14px] bg-ink p-5">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-[#2e2d34] px-2.5 py-1 text-[11px] font-medium leading-[14px] text-[#c8c7d0]">{copy.chip}</span>
        <span className="text-[12px] font-medium leading-4 text-[#c8c7d0]">{copy.when}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-full bg-[#2e2d34] text-[15px] font-semibold text-white">K</span>
        <div className="flex flex-col gap-[3px]">
          <span className="text-[15px] font-semibold leading-5 text-white">Kabir Singh</span>
          <span className="text-[12px] leading-4 text-[#c8c7d0]">Today · 4:00 PM · Video · 30 min</span>
        </div>
      </div>
      {phase === 'upcoming' && (
        <button disabled className="h-[33px] rounded-[10px] bg-[#2e2d34] text-[13px] font-semibold leading-[17px] text-[#c8c7d0]">Opens at 3:50 PM</button>
      )}
      {phase === 'join' && (
        <button onClick={onJoin} className="h-[33px] rounded-[10px] bg-white text-[13px] font-semibold leading-[17px] text-ink hover:bg-[#f1f0ec]">Join call</button>
      )}
      {phase === 'live' && (
        <button onClick={onJoin} className="h-[33px] rounded-[10px] bg-[#d94848] text-[13px] font-semibold leading-[17px] text-white hover:bg-[#c73d3d]">Join now</button>
      )}
      <span className="text-[11px] leading-[14px] text-faint">{copy.hint}</span>
    </div>
  )
}

/* ───────────────────────── C23 — View details side panel ───────────────────────── */
function SidePanel({ r, onClose, onDecline, onAccept }: { r: Request; onClose: () => void; onDecline: () => void; onAccept: () => void }) {
  useEscape(onClose)
  useScrollLock()
  const rows: [React.ReactNode, string, string, string?][] = [
    [<KindIcon key="call" kind={r.kind} size={15} />, 'Call', `${kindLabel(r.kind)} call · ${r.minutes} min`],
    [<Calendar key="when" size={15} />, 'When', `${r.when} IST`, r.conflict?.replace(' · ', ' — ')],
    [<Wallet key="pay" size={15} />, 'Payment', `${rupees(r.price)} paid`, `Held safely until you accept. Refunded to ${r.first} automatically if you decline.`],
  ]
  return (
    <div className="anim-fade fixed inset-0 z-30 bg-ink/[0.22]" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={`${r.name} request details`} className="anim-slide absolute inset-y-0 right-0 flex w-[500px] flex-col gap-5 rounded-l-2xl bg-white p-7 shadow-[-8px_0_32px_rgba(0,0,0,0.16)]">
        <div className="flex gap-3.5">
          <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] text-[20px] font-semibold text-ink-2">{r.first[0]}</span>
          <div className="flex flex-1 flex-col gap-1">
            <span className="text-[19px] font-semibold leading-[25px] text-ink">{r.name}</span>
            <span className="text-[13px] leading-[17px] text-muted">{r.handle} · {r.fanSince}</span>
            <div className="flex gap-1.5">
              <Chip className="bg-[#f5f6f9] text-ink-2">{r.context}</Chip>
              <Chip className="bg-[#fff4e5] text-[#b06810]"><Clock size={11} />{r.respondIn}</Chip>
            </div>
          </div>
          <button aria-label="Close" onClick={onClose} className="self-start text-[16px] text-muted hover:text-ink">✕</button>
        </div>
        <div className="h-px bg-line" />
        <div className="flex flex-col gap-3.5">
          {rows.map(([icon, label, value, note]) => (
            <div key={label} className="flex gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f5f6f9] text-ink-2">{icon}</span>
              <div className="flex flex-col gap-0.5">
                <span className="text-[12px] leading-4 text-muted">{label}</span>
                <span className="text-[14px] font-semibold leading-[18px] text-ink">{value}</span>
                {note && <span className="text-[12px] leading-[17px] text-faint">{note}</span>}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-1.5 rounded-xl bg-[#f5f6f9] px-4 py-3.5">
          <span className="text-[12px] font-semibold leading-4 text-muted">Message from {r.first}</span>
          <p className="text-[14px] leading-[21px] text-ink-2">{r.message}</p>
        </div>
        <div className="flex-1" />
        <div className="flex justify-end gap-2.5 border-t border-line pt-4">
          <button onClick={onDecline} className="h-[42px] rounded-[10px] border border-[#d94848] bg-white px-[18px] text-[14px] font-semibold text-[#d94848] hover:bg-[#fff5f5]">Decline</button>
          <DarkButton size="md" className="h-10" onClick={onAccept}>Accept</DarkButton>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────────── C36 — Decline modal ───────────────────────── */
const REASONS = ['I’m not available then', 'Not something I offer', 'Fully booked this week', 'Other']

function DeclineModal({ r, onClose, onConfirm }: { r: Request; onClose: () => void; onConfirm: () => void; onView: () => void }) {
  const [reason, setReason] = useState(REASONS[0])
  const [msg, setMsg] = useState('')
  const [sendLink, setSendLink] = useState(true)
  return (
    <Modal onClose={onClose} width={560} label={`Decline ${r.first}’s request?`}>
      <div className="flex flex-col gap-[18px] p-7">
        <div className="flex gap-3">
          <div className="flex flex-1 flex-col gap-[3px]">
            <h2 className="text-[19px] font-semibold leading-[25px] text-ink">Decline {r.first}’s request?</h2>
            <p className="text-[13px] leading-[17px] text-muted">{r.whenShort} · {kindLabel(r.kind)} · {r.minutes} min · {rupees(r.price)}</p>
          </div>
          <button aria-label="Close" onClick={onClose} className="self-start pt-[13px] text-[15px] leading-5 text-muted hover:text-ink">✕</button>
        </div>
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-[13px] font-semibold leading-[17px] text-ink-2">Reason</legend>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Reason">
            {REASONS.map((x) => (
              <button
                key={x}
                role="radio"
                aria-checked={reason === x}
                onClick={() => setReason(x)}
                className={`h-[33px] rounded-full px-3 text-[13px] font-medium leading-[17px] ${reason === x ? 'bg-ink text-white' : 'border border-line bg-white text-ink-2 hover:border-[#c8c7d0]'}`}
              >
                {x}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="decline-msg" className="flex gap-1.5 text-[13px] leading-[17px]">
            <span className="font-semibold text-ink-2">Message for {r.first}</span><span className="text-faint">(optional)</span>
          </label>
          <span className="text-[12px] leading-[17px] text-muted">{r.first} will see this. A short note on why helps.</span>
          <div className="flex h-[91px] flex-col rounded-[10px] border border-line bg-white px-3.5 pt-3 pb-2.5 focus-within:border-[1.5px] focus-within:border-ink focus-within:px-[13.5px]">
            <textarea
              id="decline-msg"
              autoFocus
              maxLength={300}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder={`e.g. “So sorry ${r.first}, I’m travelling that day — would love to chat another time!”`}
              className="flex-1 resize-none bg-transparent text-[14px] leading-[21px] text-ink outline-none placeholder:text-[#a09fa8]"
            />
            <span className="text-right text-[11px] leading-[14px] text-faint">{msg.length} / 300</span>
          </div>
        </div>
        <label className="flex cursor-pointer gap-2.5">
          <input type="checkbox" className="peer sr-only" checked={sendLink} onChange={(e) => setSendLink(e.target.checked)} />
          <span className={`mt-px flex size-[18px] shrink-0 items-center justify-center rounded-[5px] peer-focus-visible:ring-2 peer-focus-visible:ring-ink/30 ${sendLink ? 'bg-ink text-white' : 'border-[1.5px] border-[#d8d5cf]'}`}>
            {sendLink && <Check size={12} />}
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="text-[14px] font-medium leading-[18px] text-ink">Send my booking link so {r.first} can pick another time</span>
            <span className="text-[12px] leading-4 text-muted">They’ll see your open times for the next 30 days.</span>
          </span>
        </label>
        <div className="flex items-center gap-2 rounded-[10px] bg-[#f5f6f9] px-3 py-2.5 text-[12px] leading-[17px] text-ink-2">
          <Wallet size={14} />{r.first} gets {r.possessive} {rupees(r.price)} back automatically. The slot opens up for others.
        </div>
        <div className="flex justify-end gap-2.5">
          <GhostButton size="md" onClick={onClose}>Cancel</GhostButton>
          <DangerButton className="h-10" onClick={onConfirm}>Decline request</DangerButton>
        </div>
      </div>
    </Modal>
  )
}
