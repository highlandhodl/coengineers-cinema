import { useState, useEffect, useMemo } from 'react'
import type { MovieListResult, Genre } from '../types'
import { getNowPlaying, getGenres } from '../lib/tmdb'
import { MovieGrid } from '../components/movies/MovieGrid'
import { MovieSearch } from '../components/movies/MovieSearch'

export function HomePage() {
  const [movies, setMovies] = useState<MovieListResult[]>([])
  const [genres, setGenres] = useState<Genre[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        const [movieData, genreData] = await Promise.all([
          getNowPlaying(),
          getGenres(),
        ])
        setMovies(movieData.results)
        setGenres(genreData.genres)
      } catch (err) {
        setError('Failed to load films. Please check your connection and try again.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const filteredMovies = useMemo(() => {
    let result = movies
    if (search.trim()) {
      const query = search.toLowerCase()
      result = result.filter((m) => m.title.toLowerCase().includes(query))
    }
    if (selectedGenre !== null) {
      result = result.filter((m) => m.genre_ids.includes(selectedGenre))
    }
    return result
  }, [movies, search, selectedGenre])

  // Filter genres to only show ones that exist in current movies
  const availableGenres = useMemo(() => {
    const genreIds = new Set(movies.flatMap((m) => m.genre_ids))
    return genres.filter((g) => genreIds.has(g.id))
  }, [movies, genres])

  if (error) {
    return (
      <div className="page-enter py-20 text-center">
        <div className="mx-auto max-w-md rounded-[var(--radius-card)] bg-surface p-8">
          <p className="text-lg text-error">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 text-orange hover:text-orange-hover transition-colors cursor-pointer"
          >
            Try again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page-enter space-y-8">
      <div>
        <h1 className="text-3xl font-bold sm:text-4xl">
          Now <span className="text-orange">Showing</span>
        </h1>
        <p className="mt-2 text-muted">
          Browse what&apos;s on and book your seats
        </p>
      </div>

      <MovieSearch
        search={search}
        onSearchChange={setSearch}
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
        genres={availableGenres}
      />

      <MovieGrid movies={filteredMovies} genres={genres} loading={loading} />
    </div>
  )
}
