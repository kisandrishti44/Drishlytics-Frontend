import { useEffect, useRef, useState } from 'react'
import { API_BASE_URL } from '../services/apiClient'

function parseEvents(buffer, onEvent) {
  const chunks = buffer.split('\n\n')
  const remainder = chunks.pop() || ''

  chunks.forEach((chunk) => {
    const lines = chunk.split('\n')
    const event = lines.find((line) => line.startsWith('event:'))?.replace('event:', '').trim() || 'message'
    const data = lines
      .filter((line) => line.startsWith('data:'))
      .map((line) => line.replace('data:', '').trim())
      .join('')

    if (data) {
      try {
        onEvent({ event, data: JSON.parse(data) })
      } catch {
        onEvent({ event, data })
      }
    }
  })

  return remainder
}

export function useSseDashboard({ microcontrollerId, token, enabled, onDashboard, onAnalysis, onError }) {
  const [status, setStatus] = useState('idle')
  const retryRef = useRef(null)
  const handlersRef = useRef({ onDashboard, onAnalysis, onError })

  useEffect(() => {
    handlersRef.current = { onDashboard, onAnalysis, onError }
  }, [onAnalysis, onDashboard, onError])

  useEffect(() => {
    if (!enabled || !microcontrollerId || !token) {
      setStatus('idle')
      return undefined
    }

    const controller = new AbortController()
    let remainder = ''
    let mounted = true
    let connecting = false

    async function connect() {
      if (!mounted || controller.signal.aborted || connecting) {
        return
      }

      connecting = true

      try {
        setStatus('connecting')
        const response = await fetch(`${API_BASE_URL}/api/microcontrollers/${microcontrollerId}/stream`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        })

        if (!response.ok || !response.body) {
          throw new Error('Unable to connect to SSE stream.')
        }

        setStatus('connected')
        const reader = response.body.getReader()
        const decoder = new TextDecoder('utf-8')

        while (mounted) {
          const { value, done } = await reader.read()
          if (done) {
            break
          }

          remainder += decoder.decode(value, { stream: true })
          remainder = parseEvents(remainder, ({ event, data }) => {
            if (event === 'dashboard') {
              handlersRef.current.onDashboard?.(data)
            }
            if (event === 'analysis') {
              handlersRef.current.onAnalysis?.(data)
            }
          })
        }

        if (mounted && !controller.signal.aborted) {
          throw new Error('Stream disconnected.')
        }
      } catch (error) {
        if (!mounted || controller.signal.aborted) {
          return
        }

        setStatus('polling')
        handlersRef.current.onError?.(error)
        retryRef.current = window.setTimeout(connect, 5000)
      } finally {
        connecting = false
      }
    }

    connect()

    return () => {
      mounted = false
      controller.abort()
      if (retryRef.current) {
        window.clearTimeout(retryRef.current)
        retryRef.current = null
      }
    }
  }, [enabled, microcontrollerId, token])

  return status
}
