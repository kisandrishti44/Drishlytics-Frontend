import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import Logo from '../components/Logo'
import Badge from '../components/ui/Badge'
import { useAuth } from '../hooks/useAuth'
import { useDashboard } from '../hooks/useDashboard'
import { useI18n } from '../providers/I18nProvider'

const navItems = [
  { to: '/dashboard', labelKey: 'common.dashboard' },
  { to: '/microcontrollers', labelKey: 'common.microcontrollers' },
  { to: '/sensors', labelKey: 'common.sensors' },
  { to: '/chat', labelKey: 'common.chat' },
  { to: '/devices', labelKey: 'common.devices' },
  { to: '/about', labelKey: 'common.about' },
]

const hindiLabel = '\u0939\u093f\u0902\u0926\u0940'

function ProfileMenu({ user, onLogout, t }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handlePointerDown(event) {
      if (!menuRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-white px-2.5 py-2 shadow-sm transition hover:border-[#d2ddd3]"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t('common.profile')}
      >
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#eadbf5] bg-[#fcf9ff] text-[#233044]">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21a8 8 0 0 0-16 0" />
            <circle cx="12" cy="8" r="4" />
          </svg>
        </span>
        <svg viewBox="0 0 20 20" className={`h-4 w-4 text-[var(--text-muted)] transition ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 8 5 5 5-5" />
        </svg>
      </button>

      {open ? (
        <div className="absolute right-0 z-40 mt-3 w-[300px] overflow-hidden rounded-[22px] border border-[var(--border-soft)] bg-white shadow-[0_24px_60px_rgba(20,53,40,0.12)]">
          <div className="flex items-center gap-3 border-b border-[var(--border-soft)] px-4 py-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#eadbf5] bg-[#fcf9ff] text-[#233044]">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21a8 8 0 0 0-16 0" />
                <circle cx="12" cy="8" r="4" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold text-[var(--text-primary)]">{user?.name || t('common.profile')}</p>
              <p className="truncate text-sm text-[var(--text-muted)]">{user?.email || user?.phoneNumber || ''}</p>
            </div>
          </div>

          <div className="px-2 py-2">
            <div className="flex items-center gap-3 rounded-[16px] px-3 py-3 text-[var(--text-primary)]">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f3f6fb] text-[#1b4ed8]">
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 15h.01" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                </svg>
              </span>
              <span className="text-base font-medium">{t('common.userSettings')}</span>
            </div>
            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-[16px] px-3 py-3 text-left text-[var(--text-primary)] transition hover:bg-[#f6f8f4]"
              onClick={onLogout}
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f6f8f4] text-[var(--text-primary)]">
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <path d="M16 17l5-5-5-5" />
                  <path d="M21 12H9" />
                </svg>
              </span>
              <span className="text-base font-medium">{t('common.logout')}</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function AppShell() {
  const { t, language, setLanguage } = useI18n()
  const { logout, user } = useAuth()
  const { selectedMicrocontroller } = useDashboard()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isChatRoute = location.pathname.startsWith('/chat')

  const linkClassName = (isActive, mobile = false) => {
    const base = mobile
      ? 'flex min-w-max items-center justify-between rounded-full px-4 py-2.5 text-sm font-medium transition'
      : 'flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition'

    if (isActive) {
      return `${base} ${mobile ? 'bg-white text-[var(--bg-sidebar)] shadow-sm' : 'bg-white/10 text-white'}`
    }

    return `${base} ${mobile ? 'text-white/82 hover:bg-white/10 hover:text-white' : 'text-white/72 hover:bg-white/5 hover:text-white'}`
  }

  return (
    <div className="min-h-screen p-0 sm:p-3 md:p-4 lg:h-[100dvh] lg:overflow-hidden">
      <div className="grid min-h-screen overflow-hidden bg-white shadow-[var(--shadow-soft)] sm:min-h-[calc(100vh-1.5rem)] sm:rounded-[34px] lg:h-full lg:min-h-0 lg:grid-cols-[272px_minmax(0,1fr)]">
        <aside className="hidden h-full min-h-0 self-stretch rounded-l-[34px] bg-[var(--bg-sidebar)] p-5 text-white lg:flex lg:flex-col">
          <div className="mb-8 shrink-0"><Logo /></div>
          <nav className="soft-scrollbar flex-1 space-y-2 overflow-y-auto pr-1">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => linkClassName(isActive)}>
                <span>{t(item.labelKey)}</span>
                {item.to === '/dashboard' && selectedMicrocontroller ? <span className="h-2 w-2 rounded-full bg-[#8fcd95]"></span> : null}
              </NavLink>
            ))}
          </nav>
          <div className="mt-6 shrink-0 rounded-[28px] bg-white/6 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-white/55">{t('common.fieldUnit')}</p>
            <p className="mt-2 font-medium">{selectedMicrocontroller?.name || t('dashboard.chooseController')}</p>
            <p className="mt-1 text-sm text-white/65">{selectedMicrocontroller?.location || t('common.tagline')}</p>
          </div>
        </aside>

        <div className="flex min-w-0 min-h-0 flex-col bg-[var(--bg-panel)]">
          <header className="shrink-0 border-b border-[var(--border-soft)] bg-white/92 backdrop-blur">
            <div className="flex items-center gap-3 px-3 py-3 sm:px-4 md:px-6">
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-soft)] bg-white text-[var(--text-primary)] lg:hidden"
                onClick={() => setMobileMenuOpen((current) => !current)}
                aria-label="Toggle navigation"
              >
                <span className="space-y-1.5">
                  <span className="block h-0.5 w-5 bg-current"></span>
                  <span className="block h-0.5 w-5 bg-current"></span>
                  <span className="block h-0.5 w-5 bg-current"></span>
                </span>
              </button>

              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] sm:text-sm">{t('common.welcome')}</p>
                <h1 className="truncate text-lg font-semibold text-[var(--text-primary)] sm:text-xl">{user?.name || t('common.appName')}</h1>
              </div>

              <div className="hidden items-center gap-3 sm:flex">
                {selectedMicrocontroller ? <Badge tone={selectedMicrocontroller.status === 'ONLINE' ? 'success' : 'warning'}>{selectedMicrocontroller.status}</Badge> : null}
                <div className="inline-flex rounded-full bg-[#f0f4ef] p-1">
                  <button type="button" className={`rounded-full px-3 py-1.5 text-sm ${language === 'en' ? 'bg-white shadow-sm' : ''}`} onClick={() => setLanguage('en')}>EN</button>
                  <button type="button" className={`rounded-full px-3 py-1.5 text-sm ${language === 'hi' ? 'bg-white shadow-sm' : ''}`} onClick={() => setLanguage('hi')}>{hindiLabel}</button>
                </div>
                <ProfileMenu user={user} onLogout={logout} t={t} />
              </div>
            </div>

            <div className="border-t border-[var(--border-soft)] bg-[var(--bg-sidebar)] px-3 py-3 text-white lg:hidden">
              <div className="soft-scrollbar flex gap-2 overflow-x-auto pb-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) => linkClassName(isActive, true)}
                  >
                    <span>{t(item.labelKey)}</span>
                    {item.to === '/dashboard' && selectedMicrocontroller ? <span className="ml-3 h-2 w-2 rounded-full bg-[#f1b34b]"></span> : null}
                  </NavLink>
                ))}
              </div>

              {mobileMenuOpen ? (
                <div className="mt-3 grid gap-3 rounded-[24px] bg-white/8 p-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex rounded-full bg-white/10 p-1">
                      <button type="button" className={`rounded-full px-3 py-1.5 text-sm ${language === 'en' ? 'bg-white text-[var(--bg-sidebar)] shadow-sm' : ''}`} onClick={() => setLanguage('en')}>EN</button>
                      <button type="button" className={`rounded-full px-3 py-1.5 text-sm ${language === 'hi' ? 'bg-white text-[var(--bg-sidebar)] shadow-sm' : ''}`} onClick={() => setLanguage('hi')}>{hindiLabel}</button>
                    </div>
                    {selectedMicrocontroller ? <Badge tone={selectedMicrocontroller.status === 'ONLINE' ? 'success' : 'warning'}>{selectedMicrocontroller.status}</Badge> : null}
                  </div>

                  <div className="rounded-[20px] bg-white/6 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/55">{t('common.fieldUnit')}</p>
                    <p className="mt-2 font-medium text-white">{selectedMicrocontroller?.name || t('dashboard.chooseController')}</p>
                    <p className="mt-1 text-sm text-white/72">{selectedMicrocontroller?.location || t('common.tagline')}</p>
                  </div>

                  <div className="rounded-[20px] bg-white/8 p-3">
                    <p className="text-sm font-semibold text-white">{user?.name || t('common.profile')}</p>
                    <p className="mt-1 text-sm text-white/72">{user?.email || user?.phoneNumber || ''}</p>
                  </div>

                  <div>
                    <button type="button" className="w-full rounded-full bg-white px-4 py-2 text-sm font-medium text-[var(--bg-sidebar)]" onClick={logout}>{t('common.logout')}</button>
                  </div>
                </div>
              ) : null}
            </div>
          </header>

          <main className={`min-w-0 min-h-0 flex-1 p-3 sm:p-4 md:p-6 ${isChatRoute ? 'overflow-visible lg:overflow-hidden' : 'overflow-y-auto'}`}>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

export default AppShell
