import { profile } from '../../data/profile'
import { SocialLinks } from '../ui/SocialLinks'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <p className="font-mono text-xs text-muted">© 2026 {profile.name}</p>
        <SocialLinks />
      </div>
    </footer>
  )
}
