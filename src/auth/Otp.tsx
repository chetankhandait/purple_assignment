import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { AuthBackdrop, AuthCard, BackButton, FieldError, HeadingGroup, PrimaryButton } from '../ui/Auth'
import { DEMO, useAuth } from './store'

const LEN = 6

/** 3e — OTP Verification (default, filled, incorrect code). */
export function OtpVerify() {
  const { state } = useAuth()
  const nav = useNavigate()
  const [digits, setDigits] = useState<string[]>(Array(LEN).fill(''))
  const [error, setError] = useState(false)
  const [seconds, setSeconds] = useState(30)
  const refs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (seconds <= 0) return
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds])

  if (!state.phone) return <Navigate to="/signin/phone" replace />

  const code = digits.join('')
  const put = (i: number, raw: string) => {
    const chars = raw.replace(/\D/g, '').split('')
    if (!chars.length) return
    const next = [...digits]
    chars.slice(0, LEN - i).forEach((c, k) => (next[i + k] = c))
    setDigits(next)
    setError(false)
    refs.current[Math.min(i + chars.length, LEN - 1)]?.focus()
  }
  const onKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault()
      const next = [...digits]
      if (next[i]) next[i] = ''
      else if (i > 0) { next[i - 1] = ''; refs.current[i - 1]?.focus() }
      setDigits(next)
      setError(false)
    } else if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus()
    else if (e.key === 'ArrowRight' && i < LEN - 1) refs.current[i + 1]?.focus()
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (code !== DEMO.otp) return setError(true)
    nav('/onboarding/profile')
  }

  return (
    <AuthBackdrop strong top={287}>
      <AuthCard>
        <form onSubmit={submit} noValidate className="flex flex-col gap-6 p-12">
          <div className="flex"><BackButton to="/signin/phone" /></div>
          <HeadingGroup title="Enter verification code" sub={`We sent a 6-digit code to ${state.phone}.`} />
          <div className="flex justify-between" role="group" aria-label="Verification code">
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => { refs.current[i] = el }}
                value={d}
                autoFocus={i === 0}
                inputMode="numeric"
                autoComplete={i === 0 ? 'one-time-code' : 'off'}
                aria-label={`Digit ${i + 1}`}
                aria-invalid={error || undefined}
                maxLength={LEN}
                onChange={(e) => put(i, e.target.value)}
                onKeyDown={(e) => onKey(i, e)}
                onFocus={(e) => e.target.select()}
                className={`size-14 rounded-lg bg-white text-center font-inter text-[20px] font-medium leading-6 outline-none ${
                  error ? 'border-[1.5px] border-danger text-danger' : 'border border-line text-[#17171c] focus:border-ink-2/60'
                }`}
              />
            ))}
          </div>
          {error && <FieldError>That code didn't match. Try again.</FieldError>}
          <p className="flex justify-center gap-1 text-[12px] leading-4">
            <span className="text-muted">Didn't get a code?</span>
            {seconds > 0 ? (
              <span className="text-ink-2">Resend in 00:{String(seconds).padStart(2, '0')}</span>
            ) : (
              <button type="button" className="text-ink-2 underline" onClick={() => { setSeconds(30); setDigits(Array(LEN).fill('')); setError(false); refs.current[0]?.focus() }}>
                Resend code
              </button>
            )}
          </p>
          <PrimaryButton type="submit" disabled={code.length < LEN}>Verify</PrimaryButton>
        </form>
      </AuthCard>
    </AuthBackdrop>
  )
}
