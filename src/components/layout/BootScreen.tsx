import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BOOT_DURATION_MS as DURATION_MS, markBootSeen } from './bootState'

const LINES = [
  '> boot sequence v2.6 …',
  '> init kernel ………………… [ok]',
  '> loading modules ……………… [ok]',
  '> running test suite ………… 128/128 passed',
  '> welcome, visitor.',
]

/** Pantalla de carga breve estilo terminal (una vez por sesión). */
export function BootScreen({ enabled }: { enabled: boolean }) {
  const [visible, setVisible] = useState(enabled)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (!visible) return
    const step = (DURATION_MS - 250) / LINES.length
    const timers = LINES.map((_, i) => window.setTimeout(() => setShown(i + 1), step * i))
    const done = window.setTimeout(() => {
      setVisible(false)
      markBootSeen()
    }, DURATION_MS)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(done)
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot"
          role="status"
          aria-label="Cargando portfolio"
          className="fixed inset-0 z-[100] grid place-items-center bg-bg"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="w-[min(90vw,520px)] font-mono text-sm break-words">
            {LINES.slice(0, shown).map((line, i) => (
              <p key={line} className={i === LINES.length - 1 ? 'text-cyan glow-cyan' : 'text-muted'}>
                {line}
              </p>
            ))}
            <div className="mt-5 h-0.5 w-full overflow-hidden rounded bg-white/10">
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-cyan to-violet"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: DURATION_MS / 1000 - 0.15, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
