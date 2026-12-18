import { useEffect, useState } from 'react'

/** Devuelve true cuando el navegador queda ocioso (o tras un timeout), para diferir trabajo no crítico. */
export function useIdle(enabled = true, timeout = 1500): boolean {
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    if (!enabled) return
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => setIdle(true), { timeout })
      return () => window.cancelIdleCallback(id)
    }
    const t = setTimeout(() => setIdle(true), 300)
    return () => clearTimeout(t)
  }, [enabled, timeout])
  return idle
}
