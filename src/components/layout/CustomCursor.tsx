import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

const INTERACTIVE = 'a, button, input, textarea, select, label, [role="button"]'

/** Punto + halo que siguen al mouse. Solo se monta en desktop sin reduced-motion. */
export function CustomCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const haloX = useSpring(x, { stiffness: 220, damping: 24, mass: 0.6 })
  const haloY = useSpring(y, { stiffness: 220, damping: 24, mass: 0.6 })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    document.documentElement.classList.add('has-custom-cursor')
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      setHovering(!!(e.target as Element | null)?.closest?.(INTERACTIVE))
    }
    const onLeave = () => setVisible(false)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [x, y])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]" style={{ opacity: visible ? 1 : 0 }}>
      <motion.div
        className="absolute left-0 top-0 rounded-full border border-cyan/60 bg-cyan/5 shadow-[0_0_30px_-4px_var(--color-cyan)]"
        style={{ x: haloX, y: haloY, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: hovering ? 56 : 34, height: hovering ? 56 : 34, borderColor: hovering ? '#a855f7' : '#22d3ee99' }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="absolute left-0 top-0 size-1.5 rounded-full bg-cyan"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      />
    </div>
  )
}
