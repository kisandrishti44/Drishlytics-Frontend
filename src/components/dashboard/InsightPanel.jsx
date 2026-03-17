import Badge from '../ui/Badge'
import Card from '../ui/Card'
import { formatDateTime } from '../../lib/formatters'
import { useI18n } from '../../providers/I18nProvider'

function InsightPanel({ insight }) {
  const { language, t } = useI18n()

  return (
    <Card className="h-full bg-[linear-gradient(180deg,#ffffff_0%,#f7fbf5_100%)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-[var(--text-muted)]">{t('common.latestInsight')}</p>
          <h3 className="mt-1 text-2xl font-semibold text-[var(--text-primary)]">{insight?.category || '--'}</h3>
        </div>
        <Badge tone="warning">LLM</Badge>
      </div>
      <div className="mt-5 space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{t('dashboard.insightSummary')}</p>
          <p className="mt-2 text-sm leading-6 text-[var(--text-primary)]">{insight?.summary || '--'}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{t('dashboard.issue')}</p>
          <p className="mt-2 text-sm leading-6 text-[var(--text-primary)]">{insight?.problemStatement || '--'}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{t('dashboard.solution')}</p>
          <p className="mt-2 text-sm leading-6 text-[var(--text-primary)]">{insight?.solution || '--'}</p>
        </div>
      </div>
      <p className="mt-5 text-xs text-[var(--text-muted)]">{formatDateTime(insight?.updatedAt || insight?.createdAt, language)}</p>
    </Card>
  )
}

export default InsightPanel
