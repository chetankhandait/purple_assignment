import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthBackdrop, AuthCard, FieldError, PrimaryButton, TextField } from '../ui/Auth'
import { Apple, DeviceMobile, Envelope, Google } from '../icons'
import { DEMO, isEmail, useAuth } from './store'

/** 3a — Sign In or Sign Up (Creator), email and phone variants. */
export function SignIn({ mode }: { mode: 'email' | 'phone' }) {
  const { state, set } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState(state.email)
  const [phone, setPhone] = useState(state.phone)
  const [error, setError] = useState('')

  const value = mode === 'email' ? email : phone
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (mode === 'email') {
      if (!isEmail(email)) return setError('Please enter a valid email address.')
      const clean = email.trim().toLowerCase()
      set({ email: clean })
      nav(DEMO.existingEmails.includes(clean) ? '/signin/password' : '/signup/password')
    } else {
      const digits = phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')
      if (digits.length !== 10) return setError('Please enter a valid 10-digit mobile number.')
      set({ phone: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` })
      nav('/verify')
    }
  }

  return (
    <AuthBackdrop top={mode === 'email' ? 174 : 262}>
      <AuthCard>
        <form onSubmit={submit} noValidate className="flex flex-col gap-6 px-12 pt-12 pb-8">
          <img src="/img/brand-mark.png" alt="" className="mx-auto size-[72px] rounded-full" />
          <div className="flex flex-col gap-1 text-center">
            <h1 className="text-[20px] font-semibold leading-7 text-ink-2">Welcome to Creators.app</h1>
            <p className="text-[16px] leading-6 text-muted">Please sign in or sign up below.</p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <label htmlFor="auth-id" className="text-[16px] font-semibold leading-6 text-ink-2">
                {mode === 'email' ? 'Email' : 'Mobile number'}
              </label>
              <button
                type="button"
                onClick={() => nav(mode === 'email' ? '/signin/phone' : '/signin', { replace: true })}
                className="flex items-center gap-1.5 text-[16px] font-semibold leading-6 text-muted hover:text-ink-2"
              >
                {mode === 'email' ? <DeviceMobile size={16} className="text-ink-2" /> : <Envelope size={16} className="text-ink-2" />}
                {mode === 'email' ? 'Use Mobile Number' : 'Use Email'}
              </button>
            </div>
            <div className="flex flex-col gap-6">
              <TextField
                id="auth-id"
                autoFocus
                type={mode === 'email' ? 'email' : 'tel'}
                inputMode={mode === 'email' ? 'email' : 'tel'}
                autoComplete={mode === 'email' ? 'email' : 'tel'}
                placeholder={mode === 'email' ? 'you@email.com' : '+91 00000 00000'}
                value={value}
                invalid={!!error}
                aria-describedby={error ? 'auth-id-error' : undefined}
                onChange={(e) => {
                  setError('')
                  if (mode === 'email') setEmail(e.target.value)
                  else setPhone(e.target.value)
                }}
              />
              {error && <FieldError id="auth-id-error">{error}</FieldError>}
            </div>
          </div>
          <PrimaryButton type="submit" disabled={!value.trim()}>
            {mode === 'email' ? 'Continue with Email' : 'Send Code'}
          </PrimaryButton>
        </form>
        {mode === 'email' && (
          <>
          <div className="h-px bg-line-2" />
          <div className="flex flex-col gap-3 px-12 pt-8 pb-12">
            <SocialButton icon={<Google size={20} />} label="Sign in with Google" />
            <SocialButton icon={<Apple size={20} className="text-black" />} label="Sign in with Apple" />
          </div>
          </>
        )}
      </AuthCard>
    </AuthBackdrop>
  )
}

function SocialButton({ icon, label }: { icon: React.ReactNode; label: string }) {
  const nav = useNavigate()
  return (
    <button
      type="button"
      onClick={() => nav('/onboarding/profile')}
      className="flex h-[42px] items-center justify-center gap-2.5 rounded-xl border border-line bg-soft px-6 text-[16px] font-semibold leading-6 text-ink-2 hover:bg-[#f3f2ee]"
    >
      {icon}
      {label}
    </button>
  )
}
