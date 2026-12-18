import { useEffect, useState } from 'react'

interface TypewriterProps {
  words: readonly string[]
  animate?: boolean
  typeSpeed?: number
  deleteSpeed?: number
  pause?: number
}

/** Línea de terminal que escribe y borra roles en bucle. */
export function Typewriter({ words, animate = true, typeSpeed = 70, deleteSpeed = 35, pause = 1600 }: TypewriterProps) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!animate) return
    const word = words[index % words.length]
    let delay = deleting ? deleteSpeed : typeSpeed
    if (!deleting && text === word) delay = pause
    if (deleting && text === '') delay = 300

    const timer = window.setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, delay)
    return () => clearTimeout(timer)
  }, [animate, text, deleting, index, words, typeSpeed, deleteSpeed, pause])

  return (
    <p className="font-mono text-base text-ink sm:text-lg">
      <span className="text-violet-soft" aria-hidden="true">
        ~/facundo $&nbsp;
      </span>
      <span className="sr-only">Roles: {words.join(', ')}</span>
      <span aria-hidden="true">
        <span className="text-cyan">{animate ? text : words.join(' | ')}</span>
        <span className="caret ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] bg-cyan" />
      </span>
    </p>
  )
}
