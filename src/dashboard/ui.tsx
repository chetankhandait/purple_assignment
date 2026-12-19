import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Check } from '../icons'

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { size?: 'sm' | 'md' }
const sizes = { sm: 'h-[35px] px-3.5 text-[13px] leading-[17px]', md: 'h-[42px] px-[18px] text-[14px] leading-[18px]' }

/** White outlined button (Figma "Button / Decline", "Details", "Cancel"). */
export function GhostButton({ size = 'sm', className = '', ...p }: BtnProps) {
  return (
    <button
      {...p}
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] border border-line bg-white font-semibold text-ink transition-colors hover:bg-[#f7f7f9] disabled:opacity-50 ${sizes[size]} ${className}`}
    />
  )
}
/** Filled dark button (Figma "Button / Accept"). */
export function DarkButton({ size = 'sm', className = '', ...p }: BtnProps) {
  return (
    <button
      {...p}
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] bg-ink font-semibold text-white transition-colors hover:bg-[#2b2a32] disabled:cursor-default ${sizes[size]} ${className}`}
    />
  )
}
export function DangerButton({ size = 'md', className = '', ...p }: BtnProps) {
  return (
    <button
      {...p}
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#d94848] font-semibold text-white transition-colors hover:bg-[#c73d3d] ${sizes[size]} ${className}`}
    />
  )
}

export function Chip({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`inline-flex h-[22px] items-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium leading-[14px] ${className}`}>{children}</span>
}

export function Checkbox({ checked, onChange, label, disabled, size = 20 }: { checked: boolean; onChange?: (v: boolean) => void; label: string; disabled?: boolean; size?: 18 | 20 }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`flex shrink-0 items-center justify-center rounded-[5px] ${
        disabled ? 'border border-[#d8d5cf] bg-[#f3f2f0] text-[#bebdc4]' : checked ? 'bg-ink text-white' : 'border-[1.5px] border-[#d8d5cf] bg-white'
      }`}
      style={{ width: size, height: size }}
    >
      {(checked || disabled) && <Check size={size === 20 ? 13 : 12} />}
    </button>
  )
}

/** Centered modal over a #18171d/22% scrim. Closes on Escape and scrim click. */
export function Modal({ onClose, children, width, label, top }: { onClose: () => void; children: ReactNode; width: number; label: string; top?: number }) {
  useEscape(onClose)
  useScrollLock()
  return (
    <div className={`fixed inset-0 z-40 flex justify-center overflow-y-auto bg-ink/[0.22] p-4 ${top === undefined ? 'items-center' : 'items-start'}`} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="anim-pop rounded-[18px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
        style={{ width, maxWidth: '100%', marginTop: top === undefined ? undefined : top - 16 /* scrim has p-4 */ }}
      >
        {children}
      </div>
    </div>
  )
}

/** Bottom-centre success toast (Figma "Toast"). */
export function Toast({ children, action, tone = '#1a9e58' }: { children: ReactNode; action?: { label: string; onClick: () => void }; tone?: string }) {
  return (
    <div role="status" className="anim-rise fixed bottom-8 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl px-4 py-3 text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)]" style={{ background: tone }}>
      <Check size={16} />
      <span className="text-[13px] font-medium leading-[17px] whitespace-nowrap">{children}</span>
      {action && (
        <button onClick={action.onClick} className="text-[13px] font-bold leading-[17px] underline-offset-2 hover:underline">
          {action.label}
        </button>
      )}
    </div>
  )
}

/** Close on Escape. Keeps the latest handler without re-binding. */
export function useEscape(onClose: () => void) {
  const ref = useRef(onClose)
  useEffect(() => {
    ref.current = onClose
  })
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && ref.current()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
}
/** Stop the page behind an overlay from scrolling. */
export function useScrollLock() {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])
}
