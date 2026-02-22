import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import type { Movie, Video, Showtime } from '../types'
import { getMovieDetails, getMovieVideos, backdropURL, posterURL } from '../lib/tmdb'
import { formatRating, formatRuntime, formatDate } from '../lib/utils'
import { Badge } from '../components/ui/Badge'
import { Skeleton } from '../components/ui/Skeleton'

const SHOWTIMES: Showtime[] = [
  { time: '10:30', label: '10:30' },
  { time: '13:00', label: '13:00' },
  { time: '15:30', label: '15:30' },
  { time: '18:00', label: '18:00' },
  { time: '20:30', label: '20:30' },
]

export function MoviePage() {
  const { id } = useParams()
  const [movie, setMovie] = useState<Movie | null>(null)
  const [trailer, setTrailer] = useState<Video | null>(null)
  const [loading, setLoading] = useState(true)
  const [showTrailer, setShowTrailer] = useState(false)

  useEffect(() => {
    async function fetchData() {
      if (!id) return
      try {
        const [movieData, videoData] = await Promise.all([
          getMovieDetails(Number(id)),
          getMovieVideos(Number(id)),
        ])
        setMovie(movieData)
        const yt = videoData.results.find(
          (v) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')
        )
        if (yt) setTrailer(yt)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id])

  if (loading) {
    return (
      <div className="page-enter space-y-6">
        <Skeleton className="h-[400px] w-full" />
        <div className="space-y-3">
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    )
  }

  if (!movie) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-muted">Film not found.</p>
        <Link to="/" className="mt-4 inline-block text-orange hover:text-orange-hover">
          Back to films
        </Link>
      </div>
    )
  }

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <div className="page-enter space-y-8">
      {/* Backdrop */}
      <div className="relative -mx-4 -mt-8 overflow-hidden sm:-mx-6 lg:-mx-8">
        {movie.backdrop_path ? (
          <img
            src={backdropURL(movie.backdrop_path)}
            alt=""
            className="h-[300px] w-full object-cover sm:h-[400px]"
          />
        ) : (
          <div className="h-[300px] bg-surface sm:h-[400px]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent" />

        {/* Movie info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto flex max-w-7xl gap-4 sm:gap-6">
            <img
              src={posterURL(movie.poster_path, 'w342')}
              alt={movie.title}
              className="hidden h-48 w-32 rounded-lg object-cover shadow-2xl sm:block"
            />
            <div className="space-y-2">
              <h1 className="text-2xl font-bold sm:text-4xl">{movie.title}</h1>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <div className="flex items-center gap-1">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-warning">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-bold">{formatRating(movie.vote_average)}</span>
                </div>
                {movie.runtime > 0 && (
                  <span className="text-muted">{formatRuntime(movie.runtime)}</span>
                )}
                <span className="text-muted">{formatDate(movie.release_date)}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {movie.genres.map((genre) => (
                  <Badge key={genre.id}>{genre.name}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {/* Synopsis */}
        <div>
          <h2 className="mb-3 text-xl font-bold">Synopsis</h2>
          <p className="leading-relaxed text-muted">{movie.overview}</p>
        </div>

        {/* Trailer */}
        {trailer && (
          <div>
            <h2 className="mb-3 text-xl font-bold">Trailer</h2>
            {showTrailer ? (
              <div className="aspect-video overflow-hidden rounded-[var(--radius-card)]">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${trailer.key}?autoplay=1`}
                  title={trailer.name}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <button
                onClick={() => setShowTrailer(true)}
                className="group relative aspect-video w-full overflow-hidden rounded-[var(--radius-card)] bg-surface cursor-pointer"
              >
                <img
                  src={`https://img.youtube.com/vi/${trailer.key}/maxresdefault.jpg`}
                  alt="Play trailer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/40">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange transition-transform group-hover:scale-110">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-8 w-8 text-white">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </button>
            )}
          </div>
        )}

        {/* Showtimes */}
        <div>
          <h2 className="mb-1 text-xl font-bold">Showtimes</h2>
          <p className="mb-4 text-sm text-muted">{today}</p>
          <div className="flex flex-wrap gap-3">
            {SHOWTIMES.map((showtime) => (
              <Link
                key={showtime.time}
                to={`/movie/${movie.id}/seats?showtime=${showtime.time}`}
                className="rounded-[var(--radius-button)] border border-border bg-surface px-6 py-3 text-lg font-bold transition-all hover:border-orange hover:text-orange"
              >
                {showtime.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
