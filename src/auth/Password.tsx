import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { AuthBackdrop, AuthCard, BackButton, EmailChip, FieldError, HeadingGroup, PrimaryButton, TextField } from '../ui/Auth'
import { Eye } from '../icons'
import { DEMO, strongPassword, useAuth } from './store'

function PasswordField(props: { value: string; onChange: (v: string) => void; placeholder: string; invalid: boolean; describedBy?: string; autoComplete: string }) {
  const [show, setShow] = useState(false)
  return (
    <TextField
      autoFocus
      type={show ? 'text' : 'password'}
      placeholder={props.placeholder}
      value={props.value}
      invalid={props.invalid}
      autoComplete={props.autoComplete}
      aria-label={props.placeholder}
      aria-describedby={props.describedBy}
      onChange={(e) => props.onChange(e.target.value)}
      trailing={
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show} className="ml-2 text-ink-2">
          <Eye size={20} />
        </button>
      }
    />
  )
}

/** 3b — Continue with Email (Existing Account). */
export function EnterPassword() {
  const { state } = useAuth()
  const nav = useNavigate()
  const [pw, setPw] = useState('')
  const [error, setError] = useState(false)
  if (!state.email) return <Navigate to="/signin" replace />

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (pw !== DEMO.password) return setError(true)
    nav('/dashboard/bookings')
  }
  return (
    <AuthBackdrop strong top={251}>
      <AuthCard>
        <form onSubmit={submit} noValidate className="flex flex-col gap-6 p-12">
          <div className="flex"><BackButton to="/signin" /></div>
          <EmailChip email={state.email} onEdit={() => nav('/signin')} />
          <HeadingGroup title="Enter your password" sub="Welcome back! Enter your password to continue." />
          <div className="flex flex-col gap-2">
            <PasswordField
              value={pw}
              onChange={(v) => { setPw(v); setError(false) }}
              placeholder="Enter your password"
              invalid={error}
              describedBy={error ? 'pw-error' : undefined}
              autoComplete="current-password"
            />
            {error && <FieldError id="pw-error">Incorrect password. Try again or reset it.</FieldError>}
            <div className="flex justify-end">
              <button type="button" onClick={() => nav('/signin/reset')} className="text-[16px] font-semibold leading-6 text-ink hover:underline">
                Forgot password?
              </button>
            </div>
          </div>
          <PrimaryButton type="submit" disabled={!pw}>Log In</PrimaryButton>
        </form>
      </AuthCard>
    </AuthBackdrop>
  )
}

/** 3c — Continue with Email (New Account). */
export function CreatePassword() {
  const { state } = useAuth()
  const nav = useNavigate()
  const [pw, setPw] = useState('')
  const [error, setError] = useState(false)
  if (!state.email) return <Navigate to="/signin" replace />

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!strongPassword(pw)) return setError(true)
    nav('/onboarding/profile')
  }
  return (
    <AuthBackdrop strong top={267}>
      <AuthCard>
        <form onSubmit={submit} noValidate className="flex flex-col gap-6 p-12">
          <div className="flex"><BackButton to="/signin" /></div>
          <EmailChip email={state.email} onEdit={() => nav('/signin')} />
          <HeadingGroup title="Create a password" sub="You're creating a new Creators.app account." />
          <div className="flex flex-col gap-3">
            <PasswordField
              value={pw}
              onChange={(v) => { setPw(v); setError(false) }}
              placeholder="Create a password"
              invalid={error}
              describedBy="pw-req"
              autoComplete="new-password"
            />
            {error ? (
              <FieldError id="pw-req">Password must be 8+ characters and include a letter, a number, and a symbol.</FieldError>
            ) : (
              <p id="pw-req" className="font-inter text-[12px] leading-[15px] text-subtle">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>
            )}
          </div>
          {/* Figma keeps the button in its disabled style while the weak-password error shows. */}
          <PrimaryButton type="submit" disabled={!pw || error}>Create Account</PrimaryButton>
        </form>
      </AuthCard>
    </AuthBackdrop>
  )
}

/** 3b-recovery-1 / 3b-recovery-2 — Reset password request and "Check your inbox". */
export function ResetPassword({ sent }: { sent?: boolean }) {
  const { state } = useAuth()
  const nav = useNavigate()
  if (!state.email) return <Navigate to="/signin" replace />
  return (
    <AuthBackdrop strong top={251}>
      <AuthCard>
        <div className="flex flex-col gap-6 p-12">
          <div className="flex"><BackButton to={sent ? '/signin/reset' : '/signin/password'} /></div>
          <EmailChip email={state.email} onEdit={() => nav('/signin')} />
          {sent ? (
            <>
              <HeadingGroup title="Check your inbox" sub={`We've sent a password reset link to ${state.email}.`} />
              <PrimaryButton onClick={() => nav('/signin/password')}>Back to Log In</PrimaryButton>
              <p className="font-inter text-[13px] leading-4 text-subtle">
                Didn't get it?{' '}
                <button type="button" onClick={() => nav('/signin/reset')} className="hover:text-ink-2 hover:underline">Resend link</button>
              </p>
            </>
          ) : (
            <>
              <HeadingGroup title="Reset your password" sub="We'll send a reset link to the email above." />
              <PrimaryButton onClick={() => nav('/signin/reset/sent')}>Send Reset Link</PrimaryButton>
            </>
          )}
        </div>
      </AuthCard>
    </AuthBackdrop>
  )
}
