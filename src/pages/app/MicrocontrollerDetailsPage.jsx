import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import InsightPanel from '../../components/dashboard/InsightPanel'
import MetricGaugeCard from '../../components/dashboard/MetricGaugeCard'
import SensorTable from '../../components/dashboard/SensorTable'
import Card from '../../components/ui/Card'
import Skeleton from '../../components/ui/Skeleton'
import { useDashboard } from '../../hooks/useDashboard'
import { useToast } from '../../hooks/useToast'
import { useI18n } from '../../providers/I18nProvider'

function MicrocontrollerDetailsPage() {
  const { microcontrollerId } = useParams()
  const { t } = useI18n()
  const { pushToast } = useToast()
  const { refreshDashboard, refreshDevices, dashboardById, devicesById, selectMicrocontroller } = useDashboard()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        selectMicrocontroller(microcontrollerId)
        await Promise.all([refreshDashboard(microcontrollerId), refreshDevices(microcontrollerId)])
      } catch {
        pushToast({ tone: 'danger', title: t('feedback.generalError') })
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [microcontrollerId, pushToast, refreshDashboard, refreshDevices, selectMicrocontroller, t])

  if (loading) {
    return <Skeleton className="h-[70vh] w-full rounded-[32px]" />
  }

  const dashboard = dashboardById[microcontrollerId] || dashboardById[Number(microcontrollerId)]
  const devices = devicesById[microcontrollerId] || devicesById[Number(microcontrollerId)] || []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">{dashboard?.microcontrollerName || '--'}</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">{dashboard?.crop || '--'} · {dashboard?.soilType || '--'} · {devices.length} {t('dashboard.devicesAttached')}</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {(dashboard?.sensors || []).slice(0, 6).map((sensor) => <MetricGaugeCard key={sensor.deviceId} sensor={sensor} />)}
        </div>
        <InsightPanel insight={dashboard?.latestInsight} />
      </div>
      <SensorTable sensors={dashboard?.sensors || []} />
      <Card>
        <h3 className="text-xl font-semibold text-[var(--text-primary)]">{t('dashboard.devicesAttached')}</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {devices.map((device) => (
            <div key={device.id} className="rounded-2xl border border-[var(--border-soft)] bg-[#fafcf9] p-4">
              <p className="font-semibold text-[var(--text-primary)]">{device.name}</p>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{device.sensorKey}</p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{device.location}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default MicrocontrollerDetailsPage
