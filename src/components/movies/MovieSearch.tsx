import type { Genre } from '../../types'
import { cn } from '../../lib/utils'

interface MovieSearchProps {
  search: string
  onSearchChange: (value: string) => void
  selectedGenre: number | null
  onGenreChange: (genreId: number | null) => void
  genres: Genre[]
}

export function MovieSearch({
  search,
  onSearchChange,
  selectedGenre,
  onGenreChange,
  genres,
}: MovieSearchProps) {
  return (
    <div className="space-y-4">
      <div className="relative">
        <svg
          className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search films..."
          className="w-full rounded-[var(--radius-card)] border border-border bg-surface py-3 pr-4 pl-12 text-white placeholder:text-muted transition-colors focus:border-orange focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onGenreChange(null)}
          className={cn(
            'rounded-full px-4 py-1.5 text-sm font-medium transition-all cursor-pointer',
            selectedGenre === null
              ? 'bg-orange text-white'
              : 'bg-surface text-muted hover:text-white'
          )}
        >
          All
        </button>
        {genres.map((genre) => (
          <button
            key={genre.id}
            onClick={() => onGenreChange(genre.id === selectedGenre ? null : genre.id)}
            className={cn(
              'rounded-full px-4 py-1.5 text-sm font-medium transition-all cursor-pointer',
              selectedGenre === genre.id
                ? 'bg-orange text-white'
                : 'bg-surface text-muted hover:text-white'
            )}
          >
            {genre.name}
          </button>
        ))}
      </div>
    </div>
  )
}
