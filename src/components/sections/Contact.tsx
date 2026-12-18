import { useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { Send } from 'lucide-react'
import { profile } from '../../data/profile'
import { Section } from '../ui/Section'
import { SocialLinks } from '../ui/SocialLinks'
import { fadeUp } from '../ui/motion'

const inputClass =
  'w-full rounded-lg border border-line bg-white/[0.03] px-4 py-3 text-ink placeholder:text-muted/70 transition-all duration-300 focus:border-cyan focus:shadow-[0_0_20px_-6px_var(--color-cyan)] focus:outline-none'

/** Formulario sin backend: arma un mailto con asunto y cuerpo. */
export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const subject = `Contacto desde el portfolio — ${name}`
    const body = `${message}\n\n— ${name}${email ? ` (${email})` : ''}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <Section id="contacto" index="06" title="Contacto" kicker="ping">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <motion.div variants={fadeUp}>
          <p className="text-lg leading-relaxed text-ink">
            ¿Tenés una propuesta, un proyecto o querés charlar? Escribime y te respondo a la brevedad.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-block font-mono text-cyan underline-offset-4 hover:underline"
          >
            {profile.email}
          </a>
          <SocialLinks className="mt-8" />
        </motion.div>

        <motion.form variants={fadeUp} onSubmit={handleSubmit} className="glass hud-corners space-y-5 p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-2 block font-mono text-xs text-muted">
                Nombre
              </label>
              <input
                id="contact-name"
                name="name"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block font-mono text-xs text-muted">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block font-mono text-xs text-muted">
              Mensaje
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`${inputClass} resize-y`}
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-cyan px-5 py-3 font-mono text-sm font-medium text-bg shadow-[0_0_24px_-6px_var(--color-cyan)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_36px_-4px_var(--color-cyan)]"
          >
            <Send size={16} aria-hidden="true" />
            Enviar mensaje
          </button>
          <p className="font-mono text-xs text-muted">Se abrirá tu cliente de correo con el mensaje listo.</p>
        </motion.form>
      </div>
    </Section>
  )
}
