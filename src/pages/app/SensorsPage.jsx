import { useEffect } from 'react'
import Card from '../../components/ui/Card'
import EmptyState from '../../components/ui/EmptyState'
import SensorTable from '../../components/dashboard/SensorTable'
import { useDashboard } from '../../hooks/useDashboard'
import { useI18n } from '../../providers/I18nProvider'

function SensorsPage() {
  const { t } = useI18n()
  const { selectedId, dashboardById, refreshDashboard, loadMicrocontrollers } = useDashboard()

  useEffect(() => {
    loadMicrocontrollers()
  }, [loadMicrocontrollers])

  useEffect(() => {
    if (selectedId) {
      refreshDashboard(selectedId)
    }
  }, [refreshDashboard, selectedId])

  const dashboard = dashboardById[selectedId]

  if (!dashboard?.sensors?.length) {
    return <EmptyState title={t('sensors.noSensorData')} description={t('sensors.subtitle')} />
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">{t('sensors.title')}</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">{t('sensors.subtitle')}</p>
      </div>
      <SensorTable sensors={dashboard.sensors} />
      <Card>
        <h3 className="text-xl font-semibold text-[var(--text-primary)]">{t('sensors.missing')}</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {(dashboard.missingSensorKeys || []).map((key) => <span key={key} className="rounded-full bg-[#fff2db] px-3 py-1 text-sm text-[#8a5e13]">{key}</span>)}
        </div>
      </Card>
    </div>
  )
}

export default SensorsPage
