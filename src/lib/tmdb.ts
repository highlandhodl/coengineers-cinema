import type { Movie, MovieListResult, TMDBResponse, Genre, Video } from '../types'

async function fetchTMDB<T>(endpoint: string): Promise<T> {
  const response = await fetch(`/api/tmdb?path=${encodeURIComponent(endpoint)}`)
  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
  }
  return response.json()
}

export async function getNowPlaying(page = 1): Promise<TMDBResponse<MovieListResult>> {
  return fetchTMDB(`/movie/now_playing?page=${page}&region=GB`)
}

export async function getMovieDetails(id: number): Promise<Movie> {
  return fetchTMDB(`/movie/${id}`)
}

export async function getMovieVideos(id: number): Promise<{ results: Video[] }> {
  return fetchTMDB(`/movie/${id}/videos`)
}

export async function getGenres(): Promise<{ genres: Genre[] }> {
  return fetchTMDB('/genre/movie/list')
}

export function posterURL(path: string | null, size: 'w342' | 'w500' | 'w780' | 'original' = 'w500'): string {
  if (!path) return '/placeholder-poster.svg'
  return `https://image.tmdb.org/t/p/${size}${path}`
}

export function backdropURL(path: string | null, size: 'w780' | 'w1280' | 'original' = 'w1280'): string {
  if (!path) return ''
  return `https://image.tmdb.org/t/p/${size}${path}`
}
