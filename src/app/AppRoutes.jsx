import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from '../layouts/AppShell'
import AuthLayout from '../layouts/AuthLayout'
import ProtectedRoute from '../layouts/ProtectedRoute'
import ChatPage from '../pages/app/ChatPage'
import DashboardPage from '../pages/app/DashboardPage'
import DeviceManagementPage from '../pages/app/DeviceManagementPage'
import MicrocontrollerDetailsPage from '../pages/app/MicrocontrollerDetailsPage'
import MicrocontrollersPage from '../pages/app/MicrocontrollersPage'
import SensorsPage from '../pages/app/SensorsPage'
import LoginPage from '../pages/auth/LoginPage'
import OtpVerificationPage from '../pages/auth/OtpVerificationPage'
import SignupPage from '../pages/auth/SignupPage'
import AboutPage from '../pages/marketing/AboutPage'
import NotFoundPage from '../pages/marketing/NotFoundPage'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/verify-otp" element={<OtpVerificationPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/microcontrollers" element={<MicrocontrollersPage />} />
        <Route path="/microcontrollers/:microcontrollerId" element={<MicrocontrollerDetailsPage />} />
        <Route path="/sensors" element={<SensorsPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/devices" element={<DeviceManagementPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRoutes
