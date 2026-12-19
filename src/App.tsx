import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/store'
import { LandingPage } from './pages/Landing'
import { SignIn } from './auth/SignIn'
import { CreatePassword, EnterPassword, ResetPassword } from './auth/Password'
import { OtpVerify } from './auth/Otp'
import { ProfileCompletion } from './auth/Profile'
import { Website } from './onboarding/Website'
import { DashboardLayout, Home, Section } from './dashboard/routes'
import { Bookings } from './dashboard/Bookings'
import { Availability } from './dashboard/Availability'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignIn mode="email" />} />
        <Route path="/signin/phone" element={<SignIn mode="phone" />} />
        <Route path="/signin/password" element={<EnterPassword />} />
        <Route path="/signin/reset" element={<ResetPassword />} />
        <Route path="/signin/reset/sent" element={<ResetPassword sent />} />
        <Route path="/signup/password" element={<CreatePassword />} />
        <Route path="/verify" element={<OtpVerify />} />
        <Route path="/onboarding/profile" element={<ProfileCompletion />} />
        <Route path="/onboarding/website" element={<Website />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="bookings/availability" element={<Availability />} />
          <Route path="bookings/pricing" element={<Availability />} />
          <Route path=":section" element={<Section />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}
