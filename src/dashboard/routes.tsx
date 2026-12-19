import { Outlet, useParams } from 'react-router-dom'
import { useAuth } from '../auth/store'
import { Placeholder, Shell } from './Shell'
import { DashboardProvider } from './store'

export function DashboardLayout() {
  return (
    <DashboardProvider>
      <Shell>
        <Outlet />
      </Shell>
    </DashboardProvider>
  )
}

const greeting = () => {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

export function Home() {
  const { state } = useAuth()
  return <Placeholder title={`${greeting()}, ${state.profile.firstName || 'Aanya'}`} sub="Here’s what’s happening with your page today." />
}

const TITLES: Record<string, string> = {
  messages: 'Messages', analytics: 'Analytics', brands: 'Brands & Work', 'dm-automation': 'DM Automation',
  scheduling: 'Scheduling Posts', wallet: 'Wallet & Earnings', learn: 'Learn & Earn',
}
export function Section() {
  const { section = '' } = useParams()
  return <Placeholder title={TITLES[section] ?? 'Dashboard'} sub="This section isn’t part of this prototype." />
}
