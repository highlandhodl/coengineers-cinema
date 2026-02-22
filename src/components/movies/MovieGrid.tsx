import type { MovieListResult, Genre } from '../../types'
import { MovieCard } from './MovieCard'
import { Skeleton } from '../ui/Skeleton'

interface MovieGridProps {
  movies: MovieListResult[]
  genres: Genre[]
  loading: boolean
}

export function MovieGrid({ movies, genres, loading }: MovieGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="aspect-[2/3] w-full" />
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    )
  }

  if (movies.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-muted">No films found matching your search.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} genres={genres} />
      ))}
    </div>
  )
}
