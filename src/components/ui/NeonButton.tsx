import type { AnchorHTMLAttributes, ReactNode } from 'react'

interface NeonButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'ghost'
  icon?: ReactNode
}

export function NeonButton({ variant = 'primary', icon, children, className = '', ...rest }: NeonButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-mono text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5'
  const styles =
    variant === 'primary'
      ? 'bg-cyan text-bg shadow-[0_0_24px_-6px_var(--color-cyan)] hover:shadow-[0_0_36px_-4px_var(--color-cyan)]'
      : 'border border-violet/50 bg-violet/5 text-ink hover:border-violet hover:bg-violet/10 hover:shadow-[0_0_28px_-8px_var(--color-violet)]'
  return (
    <a className={`${base} ${styles} ${className}`} {...rest}>
      {icon}
      {children}
    </a>
  )
}
