import Card from '../ui/Card'
import MiniTrendChart from './MiniTrendChart'
import { formatNumber } from '../../lib/formatters'
import { useI18n } from '../../providers/I18nProvider'

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  }
}

function describeArc(x, y, radius, startAngle, endAngle) {
  const start = polarToCartesian(x, y, radius, endAngle)
  const end = polarToCartesian(x, y, radius, startAngle)
  const arcSweep = endAngle - startAngle <= 180 ? '0' : '1'
  return ['M', start.x, start.y, 'A', radius, radius, 0, arcSweep, 0, end.x, end.y].join(' ')
}

function MetricGaugeCard({ sensor }) {
  const { language, t } = useI18n()
  const value = Number(sensor?.latestValue || 0)
  const percent = Math.max(0, Math.min(100, value))
  const endAngle = -90 + (180 * percent) / 100

  return (
    <Card className="fade-up">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-[var(--text-muted)]">{sensor.label}</p>
          <h3 className="mt-1 text-3xl font-semibold text-[var(--text-primary)]">{formatNumber(value, 1, language)}<span className="ml-1 text-sm font-medium text-[var(--text-muted)]">{sensor.unit || ''}</span></h3>
        </div>
        <div className="rounded-full bg-[#eef4ec] px-3 py-1 text-xs font-semibold text-[#4e6b55]">{t('dashboard.currentReading')}</div>
      </div>
      <div className="mt-5 grid grid-cols-[120px_1fr] gap-4">
        <svg viewBox="0 0 120 72" className="h-24 w-full">
          <path d={describeArc(60, 60, 42, -90, 90)} fill="none" stroke="#e7ece7" strokeWidth="12" strokeLinecap="round" />
          <path d={describeArc(60, 60, 42, -90, endAngle)} fill="none" stroke="#6aa66f" strokeWidth="12" strokeLinecap="round" />
        </svg>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">{t('dashboard.trend')}</p>
          <MiniTrendChart points={sensor.history || []} />
        </div>
      </div>
    </Card>
  )
}

export default MetricGaugeCard
