import { Link } from 'react-router'
import type { MovieListResult, Genre } from '../../types'
import { posterURL } from '../../lib/tmdb'
import { formatRating } from '../../lib/utils'
import { Badge } from '../ui/Badge'

interface MovieCardProps {
  movie: MovieListResult
  genres: Genre[]
}

export function MovieCard({ movie, genres }: MovieCardProps) {
  const movieGenres = genres.filter((g) => movie.genre_ids.includes(g.id)).slice(0, 2)

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group block overflow-hidden rounded-[var(--radius-card)] bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange/10"
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        {movie.poster_path ? (
          <img
            src={posterURL(movie.poster_path, 'w500')}
            alt={movie.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-border text-muted">
            No Poster
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-dark/80 px-2 py-1 text-sm font-bold backdrop-blur-sm">
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-warning">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          {formatRating(movie.vote_average)}
        </div>
      </div>
      <div className="p-4">
        <h3 className="mb-2 text-base font-bold leading-tight text-white line-clamp-1">
          {movie.title}
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {movieGenres.map((genre) => (
            <Badge key={genre.id}>{genre.name}</Badge>
          ))}
          {movie.release_date && (
            <Badge variant="orange">
              {new Date(movie.release_date).getFullYear()}
            </Badge>
          )}
        </div>
      </div>
    </Link>
  )
}
