import type { CSSProperties, ReactNode } from 'react'
import { CaretDown, Image, Lightning, Lock, PaperPlaneTilt, Play, PushPin, SealCheck } from '../icons'

/**
 * "1a — Creator Website Home (Desktop)": a 1440px-wide creator site.
 * The onboarding screen renders it with CSS zoom (Figma scales it to 0.5493).
 * Accent colour and font come from the "Make it yours" panel.
 */
export type SiteTheme = { accent: string; font: string }
export type SiteOwner = { name: string; avatar: string | null; username: string }

const tile = 'flex items-center justify-center bg-[#d0cecb] text-ink-2'
const Divider = () => <div className="h-[1.8px] bg-line-2" />
const Meta = ({ children }: { children: ReactNode }) => <span className="text-[13px] leading-[17px] text-subtle">{children}</span>
const Caption = ({ children }: { children: ReactNode }) => <p className="text-[16px] font-medium leading-[21px] text-ink-2">{children}</p>
const Tag = ({ bg, fg, children }: { bg: string; fg: string; children: ReactNode }) => (
  <span className="flex h-[22px] items-center gap-1 rounded-[7px] px-[9px] text-[11px] font-semibold leading-[14px]" style={{ background: bg, color: fg }}>{children}</span>
)
const Duration = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`absolute rounded-[7px] bg-black/55 px-[9px] py-1 text-[12px] font-semibold leading-4 text-white ${className}`}>{children}</span>
)

/** Deterministic sparkle dots used on locked/PPV media. */
function Sparkles({ seed, count = 70 }: { seed: number; count?: number }) {
  let s = seed
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const size = rnd() > 0.5 ? 3.6 : 1.8
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{ left: `${rnd() * 98}%`, top: `${rnd() * 98}%`, width: size, height: size, background: rnd() > 0.5 ? '#fff' : '#ffd98c', opacity: 0.25 + rnd() * 0.55 }}
          />
        )
      })}
    </>
  )
}

const Unlock = ({ icon = false }: { icon?: boolean }) => (
  <span className="relative flex h-[38px] items-center gap-1.5 rounded-[10px] bg-white px-4 text-[14px] font-semibold leading-[18px] text-ink-2">
    {icon && <Lock size={15} />}Unlock · ₹99
  </span>
)

export function SitePreview({ theme, owner }: { theme: SiteTheme; owner: SiteOwner }) {
  const accent = theme.accent
  const style = { '--accent': accent, fontFamily: `"${theme.font}", ui-sans-serif, system-ui` } as CSSProperties
  const btn = 'flex h-[49px] items-center justify-center rounded-lg px-6 text-[16px] font-semibold leading-6 text-white bg-[var(--accent)]'

  return (
    <div className="w-[1440px] bg-white text-ink-2" style={style}>
      {/* Header · Sticky */}
      <header className="sticky top-0 z-10 flex h-[73px] items-center border-b border-line bg-white px-10">
        <span className="relative text-[16px] font-semibold leading-[21px] text-ink-2">
          Home<span className="absolute -bottom-[5px] left-0 h-[1.8px] w-full bg-ink-2" />
        </span>
        <span className="ml-[31px] text-[16px] font-semibold leading-[21px] text-muted">Exclusive</span>
        <span className="ml-auto text-[16px] font-semibold leading-[21px]">Log In</span>
        <span className={`${btn} ml-[22px] w-[82px]`}>Join</span>
        <span className="ml-4 flex size-9 items-center justify-center rounded-full bg-soft"><PaperPlaneTilt size={16} /></span>
      </header>

      <div className="mx-20 flex gap-[23px] pt-[29px]">
        {/* Column 1 · Profile */}
        <aside className="flex w-[384px] shrink-0 flex-col gap-[25px] pt-5">
          <div className="flex flex-col items-center rounded-t-[24px] rounded-b-[16px] bg-chip pb-3">
            <div className="relative h-[400px] w-full overflow-hidden rounded-[24px]">
              <img src="/img/site-hero.jpg" alt="" className="size-full object-cover" />
              <div className="absolute inset-x-0 bottom-[-150px] h-[346px] bg-gradient-to-b from-black/0 to-black/60" />
            </div>
            <div className="relative -mt-[53px] flex w-[340px] flex-col items-center gap-[15px]">
              <div className="flex flex-col items-center gap-1.5">
                <div className="size-[107px] rounded-full border-[3px] bg-white p-1.5" style={{ borderColor: accent }}>
                  <img src={owner.avatar ?? '/img/site-avatar.jpg'} alt="" className="size-full rounded-full object-cover" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[22px] font-semibold leading-[29px]">{owner.name}</span>
                  <SealCheck size={18} />
                </div>
              </div>
              <p className="text-center text-[14px] leading-[18px] text-muted">
                Yoga teacher &amp; wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good, one mindful step at a time{' '}
                <span className="font-semibold" style={{ color: accent }}>see more</span>
              </p>
              <div className="flex w-full gap-2.5">
                <span className={`${btn} flex-1`}>Send Enquiry</span>
                <span className="flex h-[47px] flex-1 items-center justify-center gap-[5px] rounded-xl border border-line bg-white text-[16px] font-semibold">
                  Connect <CaretDown size={15} />
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-[18px] overflow-hidden rounded-2xl bg-chip p-3">
            <span className="text-[18px] font-semibold leading-6">Highlights</span>
            <div className="flex gap-2">
              {['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips'].map((h) => (
                <div key={h} className="flex w-[60px] shrink-0 flex-col items-center gap-1.5">
                  <img src="/img/brand-mark.png" alt="" className="size-[60px] rounded-xl object-cover" />
                  <span className="text-[10px] font-medium leading-[13px] text-muted">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Column 2 · Posts Feed */}
        <main className="flex w-[550px] shrink-0 flex-col gap-[14px] pt-5">
          <div className="flex gap-[10px]">
            <span className="rounded-[18px] bg-ink-2 px-4 py-[9px] text-[14px] font-semibold leading-[18px] text-white">All</span>
            <span className="rounded-[18px] border border-line px-4 py-[9px] text-[14px] font-semibold leading-[18px] text-muted">Members Only</span>
            <span className="rounded-[18px] border border-line px-4 py-[9px] text-[14px] font-semibold leading-[18px] text-muted">Public</span>
          </div>
          <span className="text-[15px] font-semibold leading-5">Recent</span>

          <article className="flex min-h-[413px] flex-col gap-3">
            <div className="flex items-center gap-1.5">
              <span className="flex items-center gap-[5px] text-[13px] font-semibold leading-[17px] text-subtle"><PushPin size={13} />Pinned</span>
              <Meta>1h ago</Meta>
            </div>
            <div className="grid h-[340px] grid-cols-[318.6px_1fr_1fr] grid-rows-2 gap-[3.6px] overflow-hidden rounded-2xl">
              <div className={`${tile} row-span-2`}><Image size={24} /></div>
              <div className={tile}><Image size={20} /></div>
              <div className={tile}><Image size={20} /></div>
              <div className={tile}><Image size={20} /></div>
              <div className={`${tile} relative`}>
                <span className="absolute inset-0 bg-black/60" />
                <span className="relative text-[24px] font-semibold text-white">+3</span>
              </div>
            </div>
            <Caption>Sunday market haul + what’s in my studio bag this week</Caption>
          </article>
          <Divider />
          <article className="flex min-h-[122px] flex-col gap-[9px]">
            <Meta>2h ago</Meta>
            <p className="text-[16px] font-medium leading-[21px]">
              Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students’ bodies, rest is a practice not a reward, and the…
            </p>
            <span className="text-[13px] font-semibold leading-[17px] text-ink">see more</span>
          </article>
          <Divider />
          <article className="flex min-h-[413px] flex-col gap-3">
            <Meta>5h ago</Meta>
            <div className="grid h-[340px] grid-cols-[318.6px_1fr] grid-rows-2 gap-[3.6px] overflow-hidden rounded-2xl">
              <div className={`${tile} row-span-2`}><Image size={24} /></div>
              <div className={tile}><Image size={24} /></div>
              <div className={tile}><Image size={24} /></div>
            </div>
            <Caption>Studio shoot</Caption>
          </article>
          <Divider />
          <article className="flex flex-col gap-3">
            <Meta>18h ago</Meta>
            <div className="relative mx-auto flex h-[440px] w-[248px] items-center justify-center rounded-2xl bg-[#242429]">
              <span className="flex size-[53px] items-center justify-center rounded-full bg-white/90"><Play size={18} /></span>
              <Duration className="right-[11px] bottom-[13px]">0:48</Duration>
            </div>
            <Caption>Quick tip: reset your breath before a hard set</Caption>
          </article>
          <Divider />
          <article className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between"><Meta>20h ago</Meta><Tag bg="#e6ecff" fg="#3753ca">New Post</Tag></div>
            <Caption>“Zone 2 cardio this week — who’s in?”</Caption>
          </article>
          <Divider />
          <article className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between"><Meta>2 days ago</Meta><Tag bg="#fce9e9" fg="#9c2227"><Lock size={11} />PPV</Tag></div>
            <div className="relative flex h-[310px] flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl bg-[#242429]">
              <span className="absolute inset-0 bg-black/40" />
              <Sparkles seed={7} />
              <Lock size={24} className="relative text-white" />
              <Unlock />
              <Duration className="top-4 left-[15px]">16:9</Duration>
              <Duration className="right-4 bottom-4">0:32</Duration>
            </div>
            <Caption>Full studio walkthrough + gear list (members bonus cut)</Caption>
          </article>
          <Divider />
          <article className="flex flex-col gap-2">
            <Meta>2d ago</Meta>
            {[['HIIT', 62], ['Yoga Flow', 38]].map(([label, pct]) => (
              <div key={label} className="relative flex h-10 items-center justify-between overflow-hidden rounded-[10px] bg-line-2 px-[13px]">
                <span className="absolute inset-y-0 left-0 rounded-[10px]" style={{ width: `${pct}%`, background: accent, opacity: 0.14 }} />
                <span className="relative text-[14px] font-medium leading-[18px]">{label}</span>
                <span className="relative text-[13px] font-semibold leading-[17px] text-muted">{pct}%</span>
              </div>
            ))}
            <Caption>Which workout style should I cover next week?</Caption>
          </article>
          <Divider />
          <article className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between"><Meta>4 days ago</Meta><Tag bg="#fcf2e0" fg="#8a5b0a">Members</Tag></div>
            <div className="grid h-[340px] grid-cols-[318.6px_1fr_1fr] grid-rows-2 gap-[3.6px] overflow-hidden rounded-2xl">
              <div className={`${tile} relative row-span-2 overflow-hidden`}>
                <span className="absolute inset-0 bg-black/40" />
                <Sparkles seed={3} />
                <Unlock icon />
              </div>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`${tile} relative`}>
                  <Image size={20} />
                  {i === 3 && <span className="absolute inset-0 bg-black/40" />}
                </div>
              ))}
            </div>
            <Caption>Behind the scenes prepping for next month’s workshop</Caption>
          </article>
          <Divider />
          <article className="flex flex-col gap-2">
            <Meta>4d ago</Meta>
            <div className="flex h-[60px] items-center gap-3 rounded-[14px] bg-line-2 px-[11px]">
              <span className="flex size-[38px] items-center justify-center rounded-full bg-ink-2 text-white"><Play size={15} /></span>
              <span className="flex items-center gap-[3.7px]">
                {[5.5, 20, 27, 25.5, 12.7, 14.6, 25.5, 27, 20, 5.5, 20, 27, 25.5, 12.7, 14.6, 25.5, 27, 20, 7.3, 20, 27, 25.5, 12.7, 14.6, 25.5, 27, 20, 7.3, 21.8, 27, 23.7, 12.7, 14.6, 25.5].map((h, i) => (
                  <span key={i} className="w-[3.6px] rounded-[1.5px] bg-subtle" style={{ height: h }} />
                ))}
              </span>
              <span className="ml-auto pr-[9px] text-[13px] font-semibold leading-[17px] text-muted">1:12</span>
            </div>
            <Caption>Voice note: staying consistent when motivation dips</Caption>
          </article>
          <Divider />
          <article className="flex flex-col gap-2">
            <Meta>6d ago</Meta>
            <img src="/img/site-flatlay.jpg" alt="" className="h-[280px] w-full rounded-2xl object-cover" />
            <Caption>Morning routine flatlay</Caption>
          </article>
          <Divider />
        </main>

        {/* Column 3 · Announcements + Subscriptions */}
        <aside className="flex w-[300px] shrink-0 flex-col gap-[25px] pt-5">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[280px] w-full overflow-hidden rounded-[24px] p-5 text-white" style={{ background: `linear-gradient(135deg, ${accent} 0%, #1f192f 100%)` }}>
              <span className="absolute -top-20 left-40 size-[220px] rounded-full bg-white/[0.08]" />
              <span className="relative inline-flex h-6 items-center gap-1.5 rounded-lg bg-white/[0.16] px-2.5 text-[11px] font-semibold leading-[14px]">
                <span className="size-[5.5px] rounded-full bg-[#ff6666]" />UPCOMING EVENT
              </span>
              <p className="absolute top-[153px] left-5 text-[20px] font-semibold leading-[26px]">Live Q&amp;A: Building a<br />Slow Morning Routine</p>
              <p className="absolute top-[218px] left-5 text-[13px] leading-[17px] text-white/75">Sun, Aug 24 · 7:00 PM</p>
              <span className="absolute top-[226px] left-5 flex h-[35px] items-center rounded-[10px] bg-white px-4 text-[13px] font-semibold leading-[17px] text-ink-2">Set Reminder</span>
            </div>
            <span className="flex gap-1.5">
              <span className="h-[5.5px] w-4 rounded-full bg-ink-2" /><span className="size-[5.5px] rounded-full bg-line" /><span className="size-[5.5px] rounded-full bg-line" />
            </span>
          </div>
          <div className="flex flex-col gap-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-[18px] font-semibold leading-6">Subscriptions</span>
              <span className="text-[13px] font-semibold leading-[17px] text-ink">View all ›</span>
            </div>
            {[
              ['Community', '₹199', 'Community posts & Lives'],
              ['Inner Circle', '₹599', 'Everything + 1:1 access'],
            ].map(([name, price, desc]) => (
              <div key={name} className="flex flex-col gap-[9px] rounded-2xl border border-line bg-chip p-5">
                <div className="flex flex-col gap-[5px]">
                  <span className="text-[16px] font-semibold leading-[21px]">{name}</span>
                  <span className="flex items-baseline gap-0.5"><span className="text-[22px] font-semibold leading-[29px]">{price}</span><span className="text-[13px] text-subtle">/mo</span></span>
                </div>
                <span className="text-[13px] leading-[17px] text-muted">{desc}</span>
                <span className={btn}>Subscribe</span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <footer className="mt-20 border-t border-line px-20 pt-8 pb-10">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-[7px] text-[14px] font-semibold leading-[18px] text-muted"><Lightning size={16} />Powered by Creator-O</span>
          <span className="text-[14px] font-semibold leading-[18px]">2.4K Subscribers</span>
        </div>
        <div className="my-[22px] h-[1.8px] bg-line-2" />
        <div className="flex items-center justify-between">
          <span className="text-[13px] leading-[17px] text-subtle">© 2026 {owner.name} · creators.app/{owner.username}</span>
          <span className="rounded-[10px] border border-line bg-chip px-5 py-[11px] text-[14px] font-semibold leading-[18px]">Create your own website</span>
        </div>
      </footer>
    </div>
  )
}
