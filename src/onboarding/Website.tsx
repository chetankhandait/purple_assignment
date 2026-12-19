import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/store'
import { CreditCard, Image, LinkSimple } from '../icons'
import { SitePreview } from './SitePreview'

const COLORS = [
  { id: 'purple', label: 'Purple', hex: '#592eff' },
  { id: 'charcoal', label: 'Charcoal', hex: '#000100' },
  { id: 'orange', label: 'Orange', hex: '#ff4d00' },
  { id: 'red', label: 'Red', hex: '#e9281f' },
]
const FONTS = ['Geist', 'Figtree', 'DM Sans', 'Urbanist']
const SCALE = 0.5493055

/** 3g — Your Website (Preview + Customize). */
export function Website() {
  const { state, set } = useAuth()
  const nav = useNavigate()
  const { color, font } = state.theme
  const accent = COLORS.find((c) => c.id === color)?.hex ?? COLORS[0].hex
  const p = state.profile
  const owner = {
    name: p.firstName ? `${p.firstName} ${p.lastName}`.trim() : 'Maya Chen',
    avatar: p.avatar,
    username: p.username || 'aanya',
  }

  return (
    <div className="min-h-screen bg-white font-inter">
      <div className="mx-auto max-w-[1440px] px-12 pt-10 pb-16">
        <h1 className="text-center text-[30px] font-bold leading-9 text-ink-2">Here's your website</h1>
        <p className="mt-1 text-center text-[15px] leading-[18px] text-muted">Preview and customize the look — you can always change this later.</p>

        <div className="mt-[42px] flex items-start gap-[23px] max-[1200px]:flex-col max-[1200px]:items-center">
          {/* Browser Chrome */}
          <div className="w-[800px] max-w-full shrink-0 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
            <div className="flex h-11 items-center gap-2 bg-chip pl-4">
              <span className="size-2 rounded-full bg-[#d1d1d1]" />
              <span className="size-2 rounded-full bg-[#d1d1d1]" />
              <span className="size-2 rounded-full bg-[#d1d1d1]" />
              <span className="rounded-full bg-white px-3 py-[5px] text-[12px] leading-[15px] text-subtle">creators.app/{owner.username}</span>
            </div>
            <div className="site-scroll mb-[19px] h-[700px] overflow-x-hidden overflow-y-auto">
              <div style={{ zoom: SCALE }}>
                <SitePreview theme={{ accent, font }} owner={owner} />
              </div>
            </div>
          </div>

          <div className="flex w-[512px] max-w-full flex-col gap-[13px] pt-1">
            <section className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-7 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
              <h2 className="text-[20px] font-bold leading-6 text-ink-2">Make it yours</h2>
              <p className="text-[13px] leading-4 text-muted">Pick a look for your site. You can change this anytime.</p>
              <fieldset className="flex flex-col gap-6">
                <legend className="mb-6 text-[13px] font-medium leading-4 text-muted">Color</legend>
                <div className="flex gap-4" role="radiogroup" aria-label="Color">
                  {COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      role="radio"
                      aria-checked={color === c.id}
                      onClick={() => set({ theme: { color: c.id, font } })}
                      className="flex w-12 flex-col items-center gap-1.5"
                    >
                      <span className={`flex size-12 items-center justify-center rounded-full ${color === c.id ? 'border-2 border-[#17171c]' : 'border-2 border-transparent hover:border-line'}`}>
                        <span className="size-9 rounded-full" style={{ background: c.hex }} />
                      </span>
                      <span className="text-[11px] leading-[13px] text-subtle">{c.label}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="flex flex-col">
                <legend className="mb-6 text-[13px] font-medium leading-4 text-muted">Font</legend>
                <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="Font">
                  {FONTS.map((f) => (
                    <button
                      key={f}
                      type="button"
                      role="radio"
                      aria-checked={font === f}
                      onClick={() => set({ theme: { color, font: f } })}
                      className={`flex h-[45px] items-center gap-3 rounded-[10px] bg-chip px-3.5 text-left ${
                        font === f ? 'border-[1.5px] border-[#17171c]' : 'border border-line hover:border-[#c8c7d0]'
                      }`}
                    >
                      <span className="text-[18px] leading-[23px] text-ink-2" style={{ fontFamily: `"${f}"` }}>Aa</span>
                      <span className="text-[13px] leading-4 text-ink-2">{f}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="h-[25px]" />
            </section>
            <section className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-7 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
              {[
                [Image, 'Post exclusive content for your subscribers'],
                [CreditCard, 'Sell memberships & one-off unlocks'],
                [LinkSimple, 'Replace every other bio link with this one'],
              ].map(([Icon, text]) => {
                const I = Icon as typeof Image
                return (
                  <p key={text as string} className="flex items-center gap-3 text-[16px] leading-[19px] text-muted">
                    <I size={19} className="shrink-0 text-ink-2" />
                    {text as string}
                  </p>
                )
              })}
            </section>
          </div>
        </div>

        <div className="mt-[42px] flex gap-[17px]">
          <button onClick={() => nav('/dashboard/bookings')} className="h-16 rounded-lg bg-violet px-[21px] text-[16px] font-medium leading-[19px] text-white hover:bg-[#4b22e8]">
            Complete Building the Website
          </button>
          <button onClick={() => nav('/dashboard/bookings')} className="h-16 rounded-lg border border-line bg-soft px-[39px] text-[16px] leading-[19px] text-ink-2 hover:bg-[#f3f2ee]">
            Skip to Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}
