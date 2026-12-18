import { profile } from '../../data/profile'
import { icons } from './icons'

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {profile.socials.map(({ label, href, icon }) => {
        const Icon = icons[icon]
        const external = href.startsWith('http')
        return (
          <li key={label}>
            <a
              href={href}
              aria-label={label === 'Email' ? `Enviar email a ${profile.email}` : `${label} de ${profile.name}`}
              title={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="grid size-11 place-items-center rounded-lg border border-line bg-white/[0.03] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/60 hover:text-cyan hover:shadow-[0_0_20px_-6px_var(--color-cyan)]"
            >
              <Icon aria-hidden="true" size={20} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
