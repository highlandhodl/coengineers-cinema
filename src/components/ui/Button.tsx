import { cn } from '../../lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-orange text-white hover:bg-orange-hover active:bg-orange-dark',
    secondary: 'bg-transparent border border-orange text-orange hover:bg-orange/10',
    ghost: 'bg-transparent text-muted hover:text-white hover:bg-surface',
    danger: 'bg-error/10 text-error hover:bg-error/20',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <button
      className={cn(
        'inline-flex cursor-pointer items-center justify-center rounded-[var(--radius-button)] font-bold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
