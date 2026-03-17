import { Link, Outlet } from 'react-router-dom'
import { useI18n } from '../providers/I18nProvider'
import Logo from '../components/Logo'

function AuthLayout() {
  const { language, setLanguage, t } = useI18n()

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl overflow-hidden rounded-[36px] bg-white shadow-[var(--shadow-soft)] lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden overflow-hidden bg-[var(--bg-sidebar)] p-10 text-white lg:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(241,179,75,0.14),transparent_18%)]"></div>
          <div className="relative flex h-full flex-col justify-between">
            <Logo />
            <div className="space-y-6">
              <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/70">{t('common.smartAgri')}</span>
              <div className="space-y-4">
                <h1 className="max-w-lg text-5xl font-semibold leading-tight text-balance">{t('auth.heroTitle')}</h1>
                <p className="max-w-xl text-base leading-7 text-white/80">{t('auth.heroCopy')}</p>
              </div>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-white/70">{t('common.company')}</p>
              <p className="mt-2 text-lg font-medium">{t('common.tagline')}</p>
            </div>
          </div>
        </section>

        <section className="relative flex flex-col justify-between bg-[var(--bg-panel)] p-6 md:p-10">
          <div className="flex items-center justify-between">
            <Link to="/login" className="text-sm font-semibold text-[var(--text-primary)] lg:hidden">{t('common.appName')}</Link>
            <div className="ml-auto inline-flex rounded-full bg-white p-1 shadow-sm">
              <button className={`rounded-full px-4 py-2 text-sm ${language === 'en' ? 'bg-[var(--bg-sidebar)] text-white' : 'text-[var(--text-muted)]'}`} onClick={() => setLanguage('en')}>EN</button>
              <button className={`rounded-full px-4 py-2 text-sm ${language === 'hi' ? 'bg-[var(--bg-sidebar)] text-white' : 'text-[var(--text-muted)]'}`} onClick={() => setLanguage('hi')}>हिंदी</button>
            </div>
          </div>
          <div className="mx-auto flex w-full max-w-md flex-1 items-center">
            <Outlet />
          </div>
        </section>
      </div>
    </div>
  )
}

export default AuthLayout
