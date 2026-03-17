import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import MicrocontrollerForm from '../../components/forms/MicrocontrollerForm'
import Badge from '../../components/ui/Badge'
import Card from '../../components/ui/Card'
import EmptyState from '../../components/ui/EmptyState'
import { useAuth } from '../../hooks/useAuth'
import { useDashboard } from '../../hooks/useDashboard'
import { useToast } from '../../hooks/useToast'
import { useI18n } from '../../providers/I18nProvider'
import { microcontrollersService } from '../../services/microcontrollersService'

function MicrocontrollersPage() {
  const { t } = useI18n()
  const { pushToast } = useToast()
  const { user } = useAuth()
  const { microcontrollers, loadMicrocontrollers, setMicrocontrollers, selectMicrocontroller } = useDashboard()
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadMicrocontrollers()
  }, [loadMicrocontrollers])

  const handleCreate = async (payload) => {
    if (!user?.id) {
      pushToast({ tone: 'danger', title: t('common.authExpired') })
      return
    }

    setSubmitting(true)
    try {
      const response = await microcontrollersService.create({
        ...payload,
        userId: user.id,
      })
      setMicrocontrollers((current) => [response.data, ...current])
      selectMicrocontroller(response.data.id)
      pushToast({ tone: 'success', title: t('controllers.createSuccess') })
    } catch (error) {
      pushToast({ tone: 'danger', title: error?.response?.data?.message || t('feedback.generalError') })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">{t('controllers.title')}</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">{t('controllers.subtitle')}</p>
      </div>
      <MicrocontrollerForm onSubmit={handleCreate} submitting={submitting} />
      {microcontrollers.length ? (
        <div className="grid gap-4 xl:grid-cols-2">
          {microcontrollers.map((controller) => (
            <Card key={controller.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)]">{controller.name}</h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{controller.serialNumber} · {controller.location}</p>
                </div>
                <Badge tone={controller.status === 'ONLINE' ? 'success' : 'warning'}>{controller.status}</Badge>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#f4f7f1] px-4 py-3 text-sm text-[var(--text-muted)]">{t('common.crop')}<p className="mt-1 font-semibold text-[var(--text-primary)]">{controller.crop || '--'}</p></div>
                <div className="rounded-2xl bg-[#f4f7f1] px-4 py-3 text-sm text-[var(--text-muted)]">{t('common.soilType')}<p className="mt-1 font-semibold text-[var(--text-primary)]">{controller.soilType || '--'}</p></div>
              </div>
              <Link to={`/microcontrollers/${controller.id}`} className="mt-5 inline-flex rounded-full bg-[var(--bg-sidebar)] px-4 py-2 text-sm font-semibold text-white">{t('common.viewDetails')}</Link>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState title={t('controllers.empty')} description={t('controllers.provisionCopy')} />
      )}
    </div>
  )
}

export default MicrocontrollersPage
