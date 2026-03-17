import { useEffect, useMemo, useState } from 'react'
import ChatComposer from '../../components/chat/ChatComposer'
import MessageList from '../../components/chat/MessageList'
import ChatSidebar from '../../components/chat/ChatSidebar'
import { useChat } from '../../hooks/useChat'
import { useToast } from '../../hooks/useToast'
import { useI18n } from '../../providers/I18nProvider'
import { chatService } from '../../services/chatService'

const quickPromptKeys = [
  'How do I improve soil moisture retention?',
  'What does leaf yellowing usually indicate?',
  'How should I monitor irrigation this week?',
]

function DeleteSessionModal({ session, onCancel, onConfirm, loading, t }) {
  if (!session) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(23,38,31,0.32)] p-4 backdrop-blur-[2px]">
      <div className="w-full max-w-[420px] rounded-[24px] border border-[var(--border-soft)] bg-white p-5 shadow-[0_24px_60px_rgba(20,53,40,0.16)]">
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{t('chat.deleteSession')}</p>
        <h3 className="mt-3 text-2xl font-semibold text-[var(--text-primary)]">{session.title}</h3>
        <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{t('chat.deleteSessionConfirm')}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            className="rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm font-medium text-[var(--text-primary)]"
            onClick={onCancel}
            disabled={loading}
          >
            {t('common.cancel')}
          </button>
          <button
            type="button"
            className="rounded-full bg-[#a83838] px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
            onClick={() => onConfirm(session)}
            disabled={loading}
          >
            {loading ? t('common.loading') : t('chat.deleteSession')}
          </button>
        </div>
      </div>
    </div>
  )
}

function ChatPage() {
  const { t } = useI18n()
  const { pushToast } = useToast()
  const { sessions, activeSessionId, messagesBySession, setActiveSessionId, loadSessions, createSession, deleteSession, loadMessages, sendMessage } = useChat()
  const [message, setMessage] = useState('')
  const [image, setImage] = useState(null)
  const [sending, setSending] = useState(false)
  const [pendingDeleteSession, setPendingDeleteSession] = useState(null)
  const [deletingSession, setDeletingSession] = useState(false)

  useEffect(() => {
    loadSessions().catch(() => {
      pushToast({ tone: 'danger', title: t('chat.loadFailure') })
    })
  }, [loadSessions, pushToast, t])

  useEffect(() => {
    if (!activeSessionId) {
      return
    }

    loadMessages(activeSessionId).catch(() => {
      pushToast({ tone: 'danger', title: t('chat.loadFailure') })
    })
  }, [activeSessionId, loadMessages, pushToast, t])

  const handleCreate = async () => {
    try {
      const session = await createSession(`${t('common.session')} ${sessions.length + 1}`)
      pushToast({ tone: 'success', title: t('chat.createSuccess') })
      return session
    } catch {
      pushToast({ tone: 'danger', title: t('feedback.generalError') })
      return null
    }
  }

  const handleDeleteRequest = (session) => {
    setPendingDeleteSession(session)
  }

  const handleDeleteConfirm = async (session) => {
    setDeletingSession(true)

    try {
      await deleteSession(session.id)
      setPendingDeleteSession(null)
      pushToast({ tone: 'success', title: t('chat.deleteSuccess') })
    } catch {
      pushToast({ tone: 'danger', title: t('feedback.generalError') })
    } finally {
      setDeletingSession(false)
    }
  }

  const handleSend = async () => {
    if (!message.trim()) {
      return
    }

    setSending(true)
    try {
      let sessionId = activeSessionId
      if (!sessionId) {
        const session = await handleCreate()
        sessionId = session?.id
      }

      if (!sessionId) {
        return
      }

      await sendMessage(sessionId, { query: message, image })
      setMessage('')
      setImage(null)
      pushToast({ tone: 'success', title: t('chat.sendSuccess') })
    } catch {
      pushToast({ tone: 'danger', title: t('chat.messageFailure') })
    } finally {
      setSending(false)
    }
  }

  const activeMessages = useMemo(() => messagesBySession[activeSessionId] || [], [activeSessionId, messagesBySession])
  const showHero = activeMessages.length === 0

  return (
    <>
      <div className="grid min-h-[calc(100dvh-11rem)] gap-6 xl:h-full xl:min-h-0 xl:grid-cols-[300px_minmax(0,1fr)]">
        <div className="order-2 min-h-0 xl:order-1 xl:h-full">
          <ChatSidebar sessions={sessions} activeSessionId={activeSessionId} onSelect={setActiveSessionId} onCreate={handleCreate} onDelete={handleDeleteRequest} />
        </div>

        <div className="order-1 min-h-0 xl:order-2 xl:h-full">
          <section className="flex min-h-[72vh] flex-col rounded-[28px] border border-[var(--border-soft)] bg-white p-4 sm:p-5 md:p-6 xl:h-full xl:min-h-0">
            <div className="mx-auto flex min-h-0 w-full max-w-[900px] flex-1 flex-col overflow-hidden">
              {showHero ? (
                <div className="shrink-0 px-2 pt-2 text-center">
                  <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">{t('chat.title')}</h2>
                  <p className="mx-auto mt-3 max-w-[620px] text-sm leading-7 text-[var(--text-muted)] sm:text-base">{t('chat.subtitle')}</p>
                  <div className="mt-5 flex w-full flex-wrap items-center justify-center gap-2">
                    {quickPromptKeys.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => setMessage(prompt)}
                        className="rounded-full border border-[var(--border-soft)] bg-[var(--bg-panel)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:border-[#c8ddca] hover:bg-[#f2f8f1]"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className={`flex min-h-0 flex-1 flex-col overflow-hidden rounded-[24px] bg-[var(--bg-panel)] ${showHero ? 'mt-6' : 'mt-0'}`}>
                <div className="flex min-h-0 flex-1 flex-col px-3 pt-3 sm:px-4 sm:pt-4 md:px-5 md:pt-5">
                  <MessageList messages={activeMessages} loading={sending} imageResolver={chatService.getMessageImageUrl} />
                </div>
                <div className="shrink-0 bg-white px-3 pb-3 pt-2 sm:px-4 sm:pb-4 md:px-5 md:pb-5">
                  <ChatComposer
                    value={message}
                    onChange={setMessage}
                    onSend={handleSend}
                    image={image}
                    onImageChange={setImage}
                    onRemoveImage={() => setImage(null)}
                    sending={sending}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <DeleteSessionModal
        session={pendingDeleteSession}
        onCancel={() => setPendingDeleteSession(null)}
        onConfirm={handleDeleteConfirm}
        loading={deletingSession}
        t={t}
      />
    </>
  )
}

export default ChatPage
