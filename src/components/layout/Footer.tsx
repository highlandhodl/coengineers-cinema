export function Footer() {
  return (
    <footer className="border-t border-border py-6 text-center text-sm text-muted">
      <div className="mx-auto max-w-7xl px-4">
        <p>
          CoEngineers Cinema &middot; Built with React + TMDB &middot;{' '}
          <a
            href="https://coengineers.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange hover:text-orange-hover transition-colors"
          >
            coengineers.ai
          </a>
        </p>
      </div>
    </footer>
  )
}
