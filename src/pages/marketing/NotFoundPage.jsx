import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useI18n } from '../../providers/I18nProvider'

function NotFoundPage() {
  const { t } = useI18n()

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <Card className="max-w-xl text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">404</p>
        <h1 className="mt-3 text-4xl font-semibold text-[var(--text-primary)]">{t('common.notFound')}</h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">The requested route does not exist in this workspace.</p>
        <Link to="/dashboard" className="mt-6 inline-flex"><Button>{t('common.goDashboard')}</Button></Link>
      </Card>
    </div>
  )
}

export default NotFoundPage
