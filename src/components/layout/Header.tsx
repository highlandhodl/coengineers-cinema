import { Link, useLocation } from 'react-router'
import { cn } from '../../lib/utils'

export function Header() {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-dark/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M2 8h20" />
              <circle cx="8" cy="14" r="2" />
              <circle cx="16" cy="14" r="2" />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight">
            CoEngineers <span className="text-orange">Cinema</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            to="/"
            className={cn(
              'rounded-[var(--radius-button)] px-4 py-2 text-sm font-medium transition-colors',
              isActive('/') ? 'bg-surface text-white' : 'text-muted hover:text-white'
            )}
          >
            Films
          </Link>
          <Link
            to="/bookings"
            className={cn(
              'rounded-[var(--radius-button)] px-4 py-2 text-sm font-medium transition-colors',
              isActive('/bookings') ? 'bg-surface text-white' : 'text-muted hover:text-white'
            )}
          >
            My Bookings
          </Link>
        </nav>
      </div>
    </header>
  )
}
