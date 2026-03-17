import axios from 'axios'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDashboard } from '../../hooks/useDashboard'
import { useToast } from '../../hooks/useToast'
import { useAuth } from '../../hooks/useAuth'
import { useI18n } from '../../providers/I18nProvider'
import { useSseDashboard } from '../../hooks/useSseDashboard'
import ControllerSwitcher from '../../components/dashboard/ControllerSwitcher'
import EmptyState from '../../components/ui/EmptyState'
import InsightPanel from '../../components/dashboard/InsightPanel'
import MetricGaugeCard from '../../components/dashboard/MetricGaugeCard'
import Skeleton from '../../components/ui/Skeleton'
import SummaryHero from '../../components/dashboard/SummaryHero'
import Card from '../../components/ui/Card'

function DashboardPage() {
  const { token } = useAuth()
  const { t } = useI18n()
  const { pushToast } = useToast()
  const navigate = useNavigate()
  const {
    microcontrollers,
    selectedId,
    selectedMicrocontroller,
    dashboardById,
    batchesById,
    loadMicrocontrollers,
    selectMicrocontroller,
    refreshDashboard,
    refreshBatches,
    mergeLiveDashboard,
  } = useDashboard()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function bootstrap() {
      setLoading(true)
      try {
        await loadMicrocontrollers()
      } catch {
        if (active) {
          pushToast({ tone: 'danger', title: t('feedback.generalError') })
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    bootstrap()

    return () => {
      active = false
    }
  }, [loadMicrocontrollers, pushToast, t])

  useEffect(() => {
    if (!selectedId) {
      return
    }

    Promise.allSettled([refreshDashboard(selectedId), refreshBatches(selectedId)])
  }, [refreshBatches, refreshDashboard, selectedId])

  const streamStatus = useSseDashboard({
    microcontrollerId: selectedId,
    token,
    enabled: Boolean(selectedId),
    onDashboard: (data) => mergeLiveDashboard(selectedId, data),
    onAnalysis: (data) => mergeLiveDashboard(selectedId, { latestInsight: data }),
    onError: (error) => {
      if (axios.isCancel(error) || error?.name === 'AbortError') {
        return
      }

      pushToast({ tone: 'danger', title: t('dashboard.streamIssue') })
      if (selectedId) {
        refreshDashboard(selectedId)
      }
    },
  })

  const dashboard = dashboardById[selectedId] || null
  const batches = batchesById[selectedId] || []
  const topSensors = useMemo(() => (dashboard?.sensors || []).slice(0, 6), [dashboard])

  if (loading) {
    return <Skeleton className="h-[70vh] w-full rounded-[32px]" />
  }

  if (!microcontrollers.length) {
    return <EmptyState title={t('dashboard.noControllers')} description={t('dashboard.createFirstController')} actionLabel={t('controllers.addController')} onAction={() => navigate('/microcontrollers')} />
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">{t('dashboard.pageTitle')}</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">{t('dashboard.pageSubtitle')}</p>
        </div>
        <div className="w-full xl:w-[360px]">
          <ControllerSwitcher controllers={microcontrollers} selectedId={selectedId} onChange={selectMicrocontroller} />
        </div>
      </div>

      <SummaryHero controller={selectedMicrocontroller} dashboard={dashboard} streamStatus={streamStatus} batches={batches} />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {topSensors.map((sensor) => <MetricGaugeCard key={sensor.deviceId} sensor={sensor} />)}
        </div>
        <InsightPanel insight={dashboard?.latestInsight} />
      </div>

      {dashboard?.missingSensorKeys?.length ? (
        <Card>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{t('dashboard.missingSensors')}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {dashboard.missingSensorKeys.map((sensorKey) => <span key={sensorKey} className="rounded-full bg-[#fff2db] px-3 py-1 text-sm text-[#8a5e13]">{sensorKey}</span>)}
          </div>
        </Card>
      ) : null}
    </div>
  )
}

export default DashboardPage
