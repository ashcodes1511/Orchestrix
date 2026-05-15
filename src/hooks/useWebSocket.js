import { useEffect, useRef, useState } from 'react'

export function useWebSocket(leadId) {
  const [events, setEvents] = useState([])
  const [status, setStatus] = useState('disconnected')
  const ws = useRef(null)

  useEffect(() => {
    if (!leadId) return
    const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:8000'

    try {
      ws.current = new WebSocket(`${wsUrl}/ws/${leadId}`)
      setStatus('connecting')

      ws.current.onopen = () => setStatus('connected')
      ws.current.onclose = () => setStatus('disconnected')
      ws.current.onerror = () => setStatus('error')
      ws.current.onmessage = (e) => {
        try {
          const event = JSON.parse(e.data)
          setEvents((prev) => [event, ...prev].slice(0, 100))
        } catch {}
      }
    } catch (err) {
      setStatus('error')
    }

    return () => {
      ws.current?.close()
    }
  }, [leadId])

  return { events, status }
}
