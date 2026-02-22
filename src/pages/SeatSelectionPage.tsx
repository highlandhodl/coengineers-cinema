import { useState, useEffect, useCallback, useMemo } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router'
import type { Movie, Seat } from '../types'
import { getMovieDetails } from '../lib/tmdb'
import { generateSeats } from '../lib/seats'
import { generateBookingRef } from '../lib/utils'
import { saveBooking } from '../lib/storage'
import { SeatMap } from '../components/seats/SeatMap'
import { SeatLegend } from '../components/seats/SeatLegend'
import { SeatSummary } from '../components/seats/SeatSummary'
import { Skeleton } from '../components/ui/Skeleton'

const MAX_SEATS = 6

export function SeatSelectionPage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const showtime = searchParams.get('showtime') || '18:00'

  const [movie, setMovie] = useState<Movie | null>(null)
  const [seats, setSeats] = useState<Seat[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      if (!id) return
      try {
        const movieData = await getMovieDetails(Number(id))
        setMovie(movieData)
        setSeats(generateSeats(Number(id), showtime))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id, showtime])

  const selectedSeats = useMemo(
    () => seats.filter((s) => s.status === 'selected'),
    [seats]
  )

  const handleSeatClick = useCallback((row: string, number: number) => {
    setSeats((prev) =>
      prev.map((seat) => {
        if (seat.row !== row || seat.number !== number) return seat
        if (seat.status === 'occupied') return seat
        if (seat.status === 'selected') {
          return { ...seat, status: seat.isAccessible ? 'accessible' as const : 'available' as const }
        }
        // Check max seats before selecting
        const currentSelected = prev.filter((s) => s.status === 'selected').length
        if (currentSelected >= MAX_SEATS) return seat
        return { ...seat, status: 'selected' as const }
      })
    )
  }, [])

  const handleClear = useCallback(() => {
    setSeats((prev) =>
      prev.map((seat) =>
        seat.status === 'selected'
          ? { ...seat, status: seat.isAccessible ? 'accessible' as const : 'available' as const }
          : seat
      )
    )
  }, [])

  const handleConfirm = useCallback(() => {
    if (!movie || selectedSeats.length === 0) return

    const today = new Date().toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

    const booking = {
      id: generateBookingRef(),
      movieId: movie.id,
      movieTitle: movie.title,
      posterPath: movie.poster_path,
      showtime,
      date: today,
      seats: selectedSeats.map((s) => ({
        row: s.row,
        number: s.number,
        type: s.type,
        price: s.price,
      })),
      totalPrice: selectedSeats.reduce((sum, s) => sum + s.price, 0),
      createdAt: new Date().toISOString(),
    }

    saveBooking(booking)
    navigate(`/booking/${booking.id}`)
  }, [movie, selectedSeats, showtime, navigate])

  if (loading) {
    return (
      <div className="page-enter space-y-6">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    )
  }

  if (!movie) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-muted">Film not found.</p>
      </div>
    )
  }

  return (
    <div className="page-enter space-y-6">
      <div>
        <button
          onClick={() => navigate(`/movie/${movie.id}`)}
          className="mb-2 flex items-center gap-1 text-sm text-muted hover:text-white transition-colors cursor-pointer"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
            <path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" />
          </svg>
          Back to film
        </button>
        <h1 className="text-2xl font-bold sm:text-3xl">{movie.title}</h1>
        <p className="mt-1 text-muted">
          Today at <span className="font-bold text-orange">{showtime}</span>
          <span className="mx-2">&middot;</span>
          Select up to {MAX_SEATS} seats
        </p>
      </div>

      <SeatLegend />

      <SeatMap
        seats={seats}
        onSeatClick={handleSeatClick}
        maxSeats={MAX_SEATS}
        selectedCount={selectedSeats.length}
      />

      <SeatSummary
        selectedSeats={selectedSeats}
        onClear={handleClear}
        onConfirm={handleConfirm}
      />
    </div>
  )
}
