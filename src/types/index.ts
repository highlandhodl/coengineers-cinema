export interface Movie {
  id: number
  title: string
  poster_path: string | null
  backdrop_path: string | null
  overview: string
  release_date: string
  vote_average: number
  runtime: number
  genres: Genre[]
}

export interface Genre {
  id: number
  name: string
}

export interface MovieListResult {
  id: number
  title: string
  poster_path: string | null
  backdrop_path: string | null
  overview: string
  release_date: string
  vote_average: number
  genre_ids: number[]
}

export interface TMDBResponse<T> {
  page: number
  results: T[]
  total_pages: number
  total_results: number
}

export interface Video {
  id: string
  key: string
  name: string
  site: string
  type: string
}

export type SeatType = 'standard' | 'premium' | 'vip'
export type SeatStatus = 'available' | 'occupied' | 'selected' | 'accessible'

export interface Seat {
  row: string
  number: number
  type: SeatType
  price: number
  status: SeatStatus
  isAccessible: boolean
}

export interface Booking {
  id: string
  movieId: number
  movieTitle: string
  posterPath: string | null
  showtime: string
  date: string
  seats: Pick<Seat, 'row' | 'number' | 'type' | 'price'>[]
  totalPrice: number
  createdAt: string
}

export interface Showtime {
  time: string
  label: string
}
