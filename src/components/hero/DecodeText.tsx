import { useEffect, useState } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@*+=<>/\\[]{}'

interface DecodeTextProps {
  text: string
  /** Duración total aproximada en ms. */
  duration?: number
  delay?: number
  animate?: boolean
  className?: string
}

/** Texto que aparece "decodificándose": caracteres aleatorios que se resuelven de izquierda a derecha. */
export function DecodeText({ text, duration = 900, delay = 0, animate = true, className }: DecodeTextProps) {
  const [output, setOutput] = useState(animate ? scramble(text, 0) : text)

  useEffect(() => {
    if (!animate) return
    let raf = 0
    let start = 0
    const tick = (now: number) => {
      if (!start) start = now
      const progress = Math.min((now - start) / duration, 1)
      setOutput(scramble(text, progress))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    const timer = window.setTimeout(() => (raf = requestAnimationFrame(tick)), delay)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [text, duration, delay, animate])

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{output}</span>
    </span>
  )
}

function scramble(text: string, progress: number): string {
  const resolved = Math.floor(text.length * progress)
  let out = ''
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (i < resolved || ch === ' ') out += ch
    else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
  }
  return out
}
