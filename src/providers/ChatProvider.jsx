import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { chatService } from '../services/chatService'

const ChatContext = createContext(null)

function sortSessions(items) {
  return [...items].sort((a, b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0))
}

function mergeSessions(current, incoming) {
  const map = new Map()

  current.forEach((session) => {
    map.set(session.id, session)
  })

  incoming.forEach((session) => {
    map.set(session.id, { ...map.get(session.id), ...session })
  })

  return sortSessions(Array.from(map.values()))
}

export function ChatProvider({ children }) {
  const [sessions, setSessions] = useState([])
  const [activeSessionId, setActiveSessionId] = useState(null)
  const [messagesBySession, setMessagesBySession] = useState({})

  const loadSessions = useCallback(async () => {
    const response = await chatService.listSessions()
    const items = sortSessions(response.data || [])

    setSessions(items)
    setActiveSessionId((current) => {
      if (current && items.some((item) => item.id === current)) {
        return current
      }

      return items[0]?.id ?? null
    })
    return items
  }, [])

  const createSession = useCallback(async (title) => {
    const response = await chatService.createSession({ title })
    const next = response.data

    setSessions((current) => mergeSessions(current, [next]))
    setMessagesBySession((current) => ({ ...current, [next.id]: current[next.id] || [] }))
    setActiveSessionId(next.id)
    return next
  }, [])

  const deleteSession = useCallback(async (sessionId) => {
    await chatService.deleteSession(sessionId)

    setSessions((current) => {
      const remaining = current.filter((session) => session.id !== sessionId)
      setActiveSessionId((active) => (active === sessionId ? remaining[0]?.id ?? null : active))
      return remaining
    })

    setMessagesBySession((current) => {
      const next = { ...current }
      delete next[sessionId]
      return next
    })
  }, [])

  const loadMessages = useCallback(async (sessionId) => {
    const response = await chatService.getMessages(sessionId)
    setMessagesBySession((current) => ({ ...current, [sessionId]: response.data || [] }))
    return response.data || []
  }, [])

  const sendMessage = useCallback(async (sessionId, payload) => {
    const response = await chatService.sendSessionMessage(sessionId, payload)
    const exchange = response.data

    if (exchange?.session && exchange?.userMessage && exchange?.assistantMessage) {
      setSessions((current) => mergeSessions(current, [exchange.session]))
      setMessagesBySession((current) => ({
        ...current,
        [sessionId]: [...(current[sessionId] || []), exchange.userMessage, exchange.assistantMessage],
      }))
    } else {
      await loadMessages(sessionId)
    }

    await loadSessions()
    setActiveSessionId(sessionId)
    return response.data
  }, [loadMessages, loadSessions])

  const value = useMemo(() => ({
    sessions,
    activeSessionId,
    activeSession: sessions.find((item) => item.id === activeSessionId) ?? null,
    messagesBySession,
    setActiveSessionId,
    loadSessions,
    createSession,
    deleteSession,
    loadMessages,
    sendMessage,
  }), [activeSessionId, createSession, deleteSession, loadMessages, loadSessions, messagesBySession, sendMessage, sessions])

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export function useChatContext() {
  const context = useContext(ChatContext)

  if (!context) {
    throw new Error('useChatContext must be used within ChatProvider')
  }

  return context
}
