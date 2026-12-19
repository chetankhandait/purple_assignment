import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { REQUESTS, UPCOMING, type Request, type Upcoming } from './data'

/** "upcoming" = C1, "join" = join window open (C48), "live" = call started (C50). */
export type CallPhase = 'upcoming' | 'join' | 'live'
export type Notice = 'soon' | 'live' | null

type State = {
  setupDone: boolean
  requests: Request[]
  upcoming: Upcoming[]
  phase: CallPhase
}
const initial: State = { setupDone: false, requests: REQUESTS, upcoming: UPCOMING, phase: 'upcoming' }
const KEY = 'creators-dashboard'

type Guard = (to: string) => boolean // return true to block (the page shows its own modal)
type Ctx = {
  state: State
  update: (p: Partial<State> | ((s: State) => Partial<State>)) => void
  notice: Notice
  setNotice: (n: Notice) => void
  go: (to: string) => void
  setGuard: (g: Guard | null) => void
}
const C = createContext<Ctx | null>(null)

export function DashboardProvider({ children }: { children: ReactNode }) {
  const nav = useNavigate()
  const [state, setState] = useState<State>(() => {
    // Dev-only: ?dash={"setupDone":true,"phase":"live"} pre-sets state for screenshots.
    const seed = import.meta.env.DEV ? new URLSearchParams(location.search).get('dash') : null
    if (seed) return { ...initial, ...JSON.parse(seed) }
    try {
      const raw = sessionStorage.getItem(KEY)
      return raw ? { ...initial, ...JSON.parse(raw) } : initial
    } catch {
      return initial
    }
  })
  const [notice, setNotice] = useState<Notice>(() => (import.meta.env.DEV ? (new URLSearchParams(location.search).get('notice') as Notice) : null))
  const guard = useRef<Guard | null>(null)

  useEffect(() => {
    sessionStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  // "Any page" call reminder (C51): shown once per session, a few seconds after the dashboard opens.
  useEffect(() => {
    if (sessionStorage.getItem('creators-notice-shown') || new URLSearchParams(location.search).has('dash')) return
    const t = setTimeout(() => {
      sessionStorage.setItem('creators-notice-shown', '1')
      setNotice('soon')
    }, 12000)
    return () => clearTimeout(t)
  }, [])

  const update = useCallback((p: Partial<State> | ((s: State) => Partial<State>)) => setState((s) => ({ ...s, ...(typeof p === 'function' ? p(s) : p) })), [])
  const go = useCallback((to: string) => {
    if (guard.current && guard.current(to)) return
    nav(to)
  }, [nav])
  const setGuard = useCallback((g: Guard | null) => {
    guard.current = g
  }, [])

  return <C.Provider value={{ state, update, notice, setNotice, go, setGuard }}>{children}</C.Provider>
}

export function useDashboard() {
  const c = useContext(C)
  if (!c) throw new Error('useDashboard outside DashboardProvider')
  return c
}
