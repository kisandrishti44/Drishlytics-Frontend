import Button from '../ui/Button'
import Card from '../ui/Card'
import { formatRelativeTime } from '../../lib/formatters'
import { useI18n } from '../../providers/I18nProvider'

function ChatSidebar({ sessions, activeSessionId, onSelect, onCreate, onDelete }) {
  const { language, t } = useI18n()

  return (
    <Card className="flex h-full min-h-0 flex-col overflow-hidden rounded-[28px] p-0">
      <div className="shrink-0 border-b border-[var(--border-soft)] px-4 py-5 md:px-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{t('common.allSessions')}</p>
            <h3 className="mt-2 text-xl font-semibold text-[var(--text-primary)]">{t('chat.title')}</h3>
          </div>
          <Button className="shrink-0 rounded-full px-4 py-2 text-sm" onClick={onCreate}>{t('common.createSession')}</Button>
        </div>
      </div>

      <div className="soft-scrollbar min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-4 md:px-5">
        {sessions.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-[var(--border-soft)] bg-[var(--bg-panel)] px-4 py-6 text-sm text-[var(--text-muted)]">
            {t('chat.emptySession')}
          </div>
        ) : null}

        {sessions.map((session) => (
          <button
            key={session.id}
            onClick={() => onSelect(session.id)}
            className={`group w-full rounded-[20px] border px-4 py-3 text-left transition ${activeSessionId === session.id ? 'border-[#c8ddca] bg-[#f2f8f1]' : 'border-transparent bg-[#f8faf7] hover:border-[#e0e8df]'}`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="line-clamp-2 font-medium text-[var(--text-primary)]">{session.title}</p>
              <div className="flex items-center gap-2">
                <span className={`mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full ${activeSessionId === session.id ? 'bg-[var(--bg-accent)]' : 'bg-[#d5e2d6]'}`}></span>
                <button
                  type="button"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--text-muted)] opacity-0 transition hover:bg-white/80 hover:text-[#9d2b2b] group-hover:opacity-100"
                  onClick={(event) => {
                    event.stopPropagation()
                    onDelete(session)
                  }}
                  aria-label={t('chat.deleteSession')}
                  title={t('chat.deleteSession')}
                >
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M19 6l-1 14H6L5 6" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                  </svg>
                </button>
              </div>
            </div>
            <p className="mt-2 line-clamp-2 text-xs leading-5 text-[var(--text-muted)]">{session.lastMessagePreview || '--'}</p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">{formatRelativeTime(session.updatedAt, language)}</p>
          </button>
        ))}
      </div>
    </Card>
  )
}

export default ChatSidebar
