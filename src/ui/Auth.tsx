import type { ButtonHTMLAttributes, CSSProperties, InputHTMLAttributes, ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Warning } from '../icons'

/**
 * Backdrop used by every auth screen: the landing page, blurred.
 * Figma uses two treatments: the first step (3a) is white 80% + 4px blur,
 * later steps are white 50% + 18.6px blur.
 */
/** `top`: true pins the card at y=222 (profile); a number pins it at that y (Figma places some cards above centre). */
export function AuthBackdrop({ strong = false, top = false, children }: { strong?: boolean; top?: boolean | number; children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Figma fills these frames with a screenshot of the landing page (cover-scaled). */}
      <div className="absolute inset-0 bg-white bg-cover bg-center" style={{ backgroundImage: 'url(/img/landing-backdrop.png)' }} />
      <div
        className={strong ? 'absolute inset-0 bg-white/50 backdrop-blur-[9.3px]' : 'absolute inset-0 bg-white/80 backdrop-blur-[2px]'}
      />
      <div
        className={`relative flex min-h-screen justify-center px-4 py-10 ${
          top === true ? 'items-start [@media(min-height:900px)]:pt-[222px]' : top ? 'items-start [@media(min-height:900px)]:pt-[var(--top)]' : 'items-center'
        }`}
        style={typeof top === 'number' ? ({ '--top': `${top}px` } as CSSProperties) : undefined}
      >
        {children}
      </div>
    </div>
  )
}

/** 560px card, radius 24, 1px #e2e0e6 border, 0 4 12 rgba(0,0,0,.08). */
export function AuthCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`w-full max-w-[560px] rounded-[24px] border border-line bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] ${className}`}>
      {children}
    </div>
  )
}

export function BackButton({ to }: { to?: string }) {
  const nav = useNavigate()
  return (
    <button type="button" aria-label="Back" onClick={() => (to ? nav(to) : nav(-1))} className="-m-1 flex size-6 items-center justify-center rounded text-muted hover:text-ink">
      <ArrowLeft size={16} />
    </button>
  )
}

export function HeadingGroup({ title, sub }: { title: string; sub: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-[18px] font-medium leading-7 text-ink-2">{title}</h1>
      <p className="text-[16px] leading-6 text-muted">{sub}</p>
    </div>
  )
}

export function EmailChip({ email, onEdit }: { email: string; onEdit: () => void }) {
  return (
    <div className="flex h-14 items-center justify-between rounded-lg bg-chip px-4 text-[16px] leading-6">
      <span className="truncate text-ink-2">{email}</span>
      <button type="button" onClick={onEdit} className="font-semibold text-ink hover:underline">Edit</button>
    </div>
  )
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean; trailing?: ReactNode; font?: 'geist' | 'inter' }
export function TextField({ invalid, trailing, className = '', font = 'geist', ...rest }: FieldProps) {
  return (
    <div
      className={`flex h-14 items-center rounded-lg bg-white px-4 transition-shadow ${
        invalid ? 'border-[1.5px] border-danger' : 'border border-line focus-within:border-ink-2/60'
      } ${className}`}
    >
      <input
        {...rest}
        aria-invalid={invalid || undefined}
        className={`h-6 min-w-0 flex-1 bg-transparent text-[16px] leading-6 outline-none ${font === 'inter' ? 'font-inter' : ''} ${
          invalid ? 'text-[#17171c]' : 'text-ink-2'
        }`}
      />
      {trailing}
    </div>
  )
}

export function FieldError({ children, id, tone = 'danger' }: { children: ReactNode; id?: string; tone?: 'danger' | 'dark' }) {
  return (
    <p id={id} role="alert" className="flex items-start gap-1.5 font-inter text-[12px] leading-[15px]">
      <Warning size={14} className="mt-px shrink-0 text-ink-2" />
      <span className={tone === 'danger' ? 'text-danger' : 'text-[#9c2226]'}>{children}</span>
    </p>
  )
}

/** Primary 48px button. Disabled = #e5e5e8 / #a6a6ad, enabled = #18171d / white. */
export function PrimaryButton({ className = '', children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className={`flex h-12 w-full items-center justify-center rounded-lg px-6 text-[16px] font-semibold leading-6 transition-colors bg-ink text-white hover:bg-[#2b2a32] disabled:bg-disabled disabled:text-disabled-text ${className}`}
    >
      {children}
    </button>
  )
}
