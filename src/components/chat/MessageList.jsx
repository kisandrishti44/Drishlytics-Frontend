import { useEffect, useRef } from 'react'
import { formatDateTime } from '../../lib/formatters'
import { useI18n } from '../../providers/I18nProvider'

function MessageList({ messages = [], loading, imageResolver }) {
  const { language, t } = useI18n()
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [messages, loading])

  return (
    <div className="soft-scrollbar flex h-full min-h-[280px] flex-col gap-4 overflow-y-auto px-1 py-1 sm:min-h-[360px]">
      {messages.length === 0 && !loading ? (
        <div className="mb-3 mt-auto w-full text-center">
          <p className="text-sm text-[var(--text-muted)]">{t('chat.noMessages')}</p>
        </div>
      ) : null}

      {messages.map((message) => {
        const isUser = message.role === 'USER'
        return (
          <div key={message.id || `${message.role}-${message.createdAt}`} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[92%] rounded-[20px] px-4 py-3 sm:max-w-[78%] ${isUser ? 'bg-[var(--bg-accent)] text-white' : 'border border-[var(--border-soft)] bg-white text-[var(--text-primary)]'}`}>
              <p className="whitespace-pre-wrap break-words text-sm leading-6">{message.content}</p>
              {message.hasImage ? <img src={imageResolver(message.id)} alt={message.imageFilename || 'attachment'} className="mt-3 max-h-56 w-full rounded-2xl object-cover" /> : null}
              <p className={`mt-2 text-[11px] uppercase tracking-[0.16em] ${isUser ? 'text-white/72' : 'text-[var(--text-muted)]'}`}>{formatDateTime(message.createdAt, language)}</p>
            </div>
          </div>
        )
      })}

      {loading ? (
        <div className="flex justify-start">
          <div className="rounded-[20px] border border-[var(--border-soft)] bg-white px-4 py-3 text-sm text-[var(--text-muted)]">
            {t('chat.assistantTyping')}
          </div>
        </div>
      ) : null}

      <div ref={bottomRef} />
    </div>
  )
}

export default MessageList
