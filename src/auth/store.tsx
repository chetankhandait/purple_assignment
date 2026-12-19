import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

/**
 * Demo-only auth state. There is no backend: rules below decide which
 * branch of the Figma flow the user sees.
 */
export const DEMO = {
  existingEmails: ['aanya@example.com'],
  password: 'Creator@123',
  otp: '123456',
  takenUsernames: ['aanya', 'admin', 'creators'],
}

type Profile = { firstName: string; lastName: string; username: string; avatar: string | null }
type State = { email: string; phone: string; profile: Profile; theme: { color: string; font: string } }
const initial: State = {
  email: '',
  phone: '',
  profile: { firstName: '', lastName: '', username: '', avatar: null },
  theme: { color: 'purple', font: 'Geist' },
}

const Ctx = createContext<{ state: State; set: (p: Partial<State>) => void; setProfile: (p: Partial<Profile>) => void } | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(() => {
    try {
      // Dev-only: ?seed=<json> pre-fills state so screenshot tooling can open deep routes.
      const seed = import.meta.env.DEV ? new URLSearchParams(location.search).get('seed') : null
      if (seed) return { ...initial, ...JSON.parse(seed) }
      const raw = sessionStorage.getItem('creators-auth')
      return raw ? { ...initial, ...JSON.parse(raw) } : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      sessionStorage.setItem('creators-auth', JSON.stringify(state))
    } catch {
      /* avatar data URLs can exceed quota; ignore */
    }
  }, [state])
  return (
    <Ctx.Provider
      value={{
        state,
        set: (p) => setState((s) => ({ ...s, ...p })),
        setProfile: (p) => setState((s) => ({ ...s, profile: { ...s.profile, ...p } })),
      }}
    >
      {children}
    </Ctx.Provider>
  )
}

export function useAuth() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useAuth outside AuthProvider')
  return c
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
export const strongPassword = (v: string) => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) && /[^A-Za-z0-9]/.test(v)
