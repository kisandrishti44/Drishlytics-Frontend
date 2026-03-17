import Badge from '../ui/Badge'
import Card from '../ui/Card'
import StatPill from '../ui/StatPill'
import { formatRelativeTime } from '../../lib/formatters'
import { useI18n } from '../../providers/I18nProvider'

function SummaryHero({ controller, dashboard, streamStatus, batches = [] }) {
  const { language, t } = useI18n()
  const online = controller?.status === 'ONLINE'

  return (
    <Card className="overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#f1f7f0_100%)]">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone={online ? 'success' : 'warning'}>{online ? t('common.online') : t('common.offline')}</Badge>
            <Badge tone={streamStatus === 'connected' ? 'accent' : 'neutral'}>{streamStatus}</Badge>
          </div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">{dashboard?.microcontrollerName || controller?.name || '--'}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-muted)]">{controller?.location || '--'} · {controller?.crop || '--'} · {controller?.soilType || '--'}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <StatPill label={t('dashboard.healthStatus')} value={controller?.status || '--'} />
            <StatPill label={t('dashboard.telemetryBatches')} value={batches.length} />
            <StatPill label={t('dashboard.lastSeen')} value={formatRelativeTime(controller?.lastSeenAt, language)} />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {Object.entries(dashboard?.latestMetrics || {}).slice(0, 4).map(([key, value]) => (
            <div key={key} className="rounded-2xl border border-[var(--border-soft)] bg-white/80 px-4 py-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{key.replace(/_/g, ' ')}</p>
              <p className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}

export default SummaryHero
