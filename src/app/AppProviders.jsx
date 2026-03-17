import { AuthProvider } from '../providers/AuthProvider'
import { ChatProvider } from '../providers/ChatProvider'
import { DashboardProvider } from '../providers/DashboardProvider'
import { I18nProvider } from '../providers/I18nProvider'
import { ToastProvider } from '../providers/ToastProvider'

function AppProviders({ children }) {
  return (
    <I18nProvider>
      <ToastProvider>
        <AuthProvider>
          <DashboardProvider>
            <ChatProvider>{children}</ChatProvider>
          </DashboardProvider>
        </AuthProvider>
      </ToastProvider>
    </I18nProvider>
  )
}

export default AppProviders
