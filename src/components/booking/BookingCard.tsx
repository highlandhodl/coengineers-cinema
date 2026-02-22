import type { Booking } from '../../types'
import { posterURL } from '../../lib/tmdb'
import { formatPrice } from '../../lib/seats'
import { Button } from '../ui/Button'

interface BookingCardProps {
  booking: Booking
  onCancel: (id: string) => void
}

export function BookingCard({ booking, onCancel }: BookingCardProps) {
  return (
    <div className="flex gap-4 rounded-[var(--radius-card)] bg-surface p-4 transition-all hover:bg-surface/80">
      {booking.posterPath && (
        <img
          src={posterURL(booking.posterPath, 'w342')}
          alt={booking.movieTitle}
          className="h-28 w-20 rounded-lg object-cover"
          loading="lazy"
        />
      )}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="font-bold">{booking.movieTitle}</h3>
          <p className="mt-0.5 text-sm text-muted">
            {booking.date} at {booking.showtime}
          </p>
          <p className="mt-1 text-sm">
            <span className="text-muted">Seats:</span>{' '}
            <span className="font-medium">
              {booking.seats.map((s) => `${s.row}${s.number}`).join(', ')}
            </span>
          </p>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div>
            <span className="text-xs text-muted">Ref: </span>
            <span className="font-mono text-sm font-bold text-orange">{booking.id}</span>
            <span className="ml-3 font-bold">{formatPrice(booking.totalPrice)}</span>
          </div>
          <Button
            variant="danger"
            size="sm"
            onClick={() => onCancel(booking.id)}
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  )
}
