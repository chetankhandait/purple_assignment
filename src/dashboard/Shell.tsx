import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../auth/store'
import { BookOpen, Calendar, CaretDown, CaretRight, ChartBar, ChatCircleDots, Handshake, House, Images, Lightning, VideoCamera, Wallet } from '../icons'
import { useDashboard } from './store'
import { DarkButton, DangerButton, GhostButton } from './ui'

const NAV = [
  { group: 'OVERVIEW', items: [
    { label: 'Home', to: '/dashboard', icon: House },
    { label: 'Bookings', to: '/dashboard/bookings', icon: Calendar },
    { label: 'Messages', to: '/dashboard/messages', icon: ChatCircleDots },
    { label: 'Analytics', to: '/dashboard/analytics', icon: ChartBar },
  ] },
  { group: 'MAIN', items: [
    { label: 'Brands & Work', to: '/dashboard/brands', icon: Handshake, badge: 3 },
    { label: 'DM Automation', to: '/dashboard/dm-automation', icon: Lightning },
    { label: 'Scheduling Posts', to: '/dashboard/scheduling', icon: Images },
  ] },
  { group: 'MORE', items: [
    { label: 'Wallet & Earnings', to: '/dashboard/wallet', icon: Wallet },
    { label: 'Learn & Earn', to: '/dashboard/learn', icon: BookOpen },
  ] },
]

const initials = (s: string) => s.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('')

function Sidebar() {
  const { pathname } = useLocation()
  const { go } = useDashboard()
  const { state } = useAuth()
  const p = state.profile
  const username = p.username || 'aanya'
  const fullName = p.firstName ? `${p.firstName} ${p.lastName}`.trim() : 'Karina Dang'
  const email = state.email || 'karinadang.design@gmail.com'
  const siteInitials = p.firstName ? initials(fullName) : 'AK'

  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex w-[266px] flex-col gap-5 overflow-y-auto border-r border-black/20 bg-[#f5f6f9] px-5 py-6">
      <div className="flex items-center gap-2 pt-px pl-px">
        <span className="size-6 rounded-md bg-ink" />
        <span className="text-[16px] font-semibold leading-6 text-ink-2">Creators.app</span>
      </div>
      <div className="flex flex-col gap-2">
        <span className="pt-1 pb-1.5 text-[12px] leading-4 text-subtle">YOUR WEBSITE</span>
        <button onClick={() => go('/onboarding/website')} className="flex h-14 items-center gap-2.5 rounded-xl border border-line bg-white px-3 text-left hover:border-[#c8c7d0]">
          <Avatar32 text={siteInitials} img={p.avatar} />
          <span className="flex-1 truncate font-manrope text-[13px] font-medium leading-[18px] text-ink-2">creators.app/{username}</span>
          <CaretRight size={16} className="text-ink-2" />
        </button>
      </div>
      {NAV.map((g) => (
        <nav key={g.group} className="flex flex-col gap-0.5" aria-label={g.group.toLowerCase()}>
          <span className="pt-1 pb-1.5 pl-2.5 text-[12px] leading-4 text-subtle">{g.group}</span>
          {g.items.map((it) => {
            const active = it.to === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(it.to)
            const I = it.icon
            return (
              <button
                key={it.to}
                onClick={() => go(it.to)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 text-left text-[16px] leading-6 text-ink-2 ${
                  active ? 'h-11 border border-line bg-white px-[11px]' : 'h-[42px] hover:bg-black/[0.04]'
                }`}
              >
                <I size={16} />
                <span className="flex-1">{it.label}</span>
                {it.badge && <span className="flex size-[18px] items-center justify-center rounded-full bg-[#e5484d] text-[12px] leading-4 text-white">{it.badge}</span>}
              </button>
            )
          })}
        </nav>
      ))}
      <div className="flex-1" />
      <div className="flex h-[63px] shrink-0 items-center gap-3 rounded-xl border border-line bg-white px-2.5">
        <Avatar32 text={p.firstName ? initials(fullName) : 'KD'} img={p.avatar} />
        <div className="min-w-0 flex-1 font-manrope">
          <div className="truncate text-[14px] font-semibold leading-6 text-ink-2">{fullName}</div>
          <div className="truncate text-[11px] leading-4 text-subtle">{email}</div>
        </div>
        <span className="flex flex-col text-ink-2">
          <CaretDown size={16} className="rotate-180" />
          <CaretDown size={16} />
        </span>
      </div>
    </aside>
  )
}

function Avatar32({ text, img }: { text: string; img: string | null }) {
  return img ? (
    <img src={img} alt="" className="size-8 shrink-0 rounded-full object-cover" />
  ) : (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2b2b2b] font-manrope text-[12px] font-semibold tracking-[0.12px] text-white">{text}</span>
  )
}

/** C51 / C51b — call notification shown top-right on any dashboard page. */
function CallNotice() {
  const { notice, setNotice, update, go } = useDashboard()
  if (!notice) return null
  const live = notice === 'live'
  return (
    <div role="alert" className="anim-drop fixed top-6 right-6 z-50 flex w-[360px] flex-col gap-3 rounded-2xl border border-line bg-white p-4 shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
      <div className="flex gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] text-[15px] font-semibold text-ink-2">K</span>
        <div className="flex flex-1 flex-col gap-[3px]">
          {live ? (
            <span className="flex items-center gap-1.5 text-[11px] font-semibold leading-[14px] tracking-[0.4px] text-[#be2828]">
              <span className="size-2 rounded-full bg-[#d94848]" />LIVE NOW
            </span>
          ) : (
            <span className="text-[11px] font-semibold leading-[14px] tracking-[0.4px] text-muted">STARTS IN 10 MIN</span>
          )}
          <span className="text-[15px] font-semibold leading-5 text-ink">{live ? 'Kabir is waiting — your call has started' : 'Your call with Kabir is coming up'}</span>
          <span className="text-[12px] leading-4 text-muted">Kabir Singh · Video · 30 min</span>
        </div>
        <button aria-label="Close" onClick={() => setNotice(null)} className="self-start text-[13px] font-medium text-faint hover:text-ink">✕</button>
      </div>
      <div className="flex gap-2">
        {live ? (
          <>
            <GhostButton className="flex-1" onClick={() => setNotice(null)}>Dismiss</GhostButton>
            <DangerButton size="sm" className="h-[33px] flex-1" onClick={() => { setNotice(null); update({ phase: 'live' }); go('/dashboard/bookings') }}>
              <VideoCamera size={14} />Join now
            </DangerButton>
          </>
        ) : (
          <>
            <GhostButton className="flex-1" onClick={() => { setNotice(null); update({ phase: 'join' }); setTimeout(() => { update({ phase: 'live' }); setNotice('live') }, 5000) }}>
              Remind me in 5 min
            </GhostButton>
            <DarkButton className="h-[33px] flex-1" onClick={() => { setNotice(null); update({ phase: 'join' }); go('/dashboard/bookings') }}>
              <VideoCamera size={14} />Open lobby
            </DarkButton>
          </>
        )}
      </div>
    </div>
  )
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      <main className="min-h-screen pl-[266px]">{children}</main>
      <CallNotice />
    </div>
  )
}

/** Placeholder dashboard used by Home and the other sidebar sections (Figma "Main (placeholder dashboard)"). */
export function Placeholder({ title, sub }: { title: string; sub: string }) {
  const bar = (w: number, c = '#e2e0e6') => <span className="block h-2.5 rounded-[5px]" style={{ width: w, background: c }} />
  return (
    <div className="flex flex-col gap-6 px-10 py-8">
      <div className="flex flex-col gap-6">
        <h1 className="text-[24px] font-semibold leading-[31px] text-ink">{title}</h1>
        <p className="text-[14px] leading-[18px] text-muted">{sub}</p>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex h-[110px] flex-col gap-2.5 rounded-[14px] border border-line p-5">
            {bar(90, '#d8d5cf')}
            <span className="block h-[22px] w-[60px] rounded-md bg-line" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {[0, 1].map((i) => (
          <div key={i} className="flex h-[380px] flex-col gap-3 rounded-[14px] border border-line p-5">
            {bar(320, '#d8d5cf')}{bar(220)}{bar(320)}{bar(220)}{bar(320)}{bar(220)}
          </div>
        ))}
      </div>
    </div>
  )
}
