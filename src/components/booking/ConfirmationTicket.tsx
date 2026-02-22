import type { Booking } from '../../types'
import { posterURL } from '../../lib/tmdb'
import { formatPrice } from '../../lib/seats'
import { formatDate } from '../../lib/utils'

interface ConfirmationTicketProps {
  booking: Booking
}

export function ConfirmationTicket({ booking }: ConfirmationTicketProps) {
  return (
    <div className="mx-auto max-w-md animate-fade-in">
      {/* Ticket container with notch effect */}
      <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-surface">
        {/* Top section with poster */}
        <div className="flex gap-4 p-6">
          {booking.posterPath && (
            <img
              src={posterURL(booking.posterPath, 'w342')}
              alt={booking.movieTitle}
              className="h-32 w-22 rounded-lg object-cover"
            />
          )}
          <div className="flex-1 space-y-1">
            <h2 className="text-lg font-bold leading-tight">{booking.movieTitle}</h2>
            <p className="text-sm text-muted">{booking.date}</p>
            <p className="text-2xl font-bold text-orange">{booking.showtime}</p>
          </div>
        </div>

        {/* Perforated line */}
        <div className="relative flex items-center px-2">
          <div className="h-6 w-6 -translate-x-1/2 rounded-full bg-dark" />
          <div className="flex-1 border-t-2 border-dashed border-border" />
          <div className="h-6 w-6 translate-x-1/2 rounded-full bg-dark" />
        </div>

        {/* Bottom section with details */}
        <div className="space-y-4 p-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted uppercase tracking-wider">Seats</p>
              <p className="mt-1 font-bold">
                {booking.seats.map((s) => `${s.row}${s.number}`).join(', ')}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted uppercase tracking-wider">Booking Ref</p>
              <p className="mt-1 font-mono font-bold text-orange">{booking.id}</p>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted uppercase tracking-wider">Breakdown</p>
            <div className="mt-2 space-y-1">
              {booking.seats.map((seat, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-muted">
                    {seat.row}{seat.number} ({seat.type})
                  </span>
                  <span>{formatPrice(seat.price)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-4">
            <span className="text-sm text-muted">Total</span>
            <span className="text-2xl font-bold text-orange">
              {formatPrice(booking.totalPrice)}
            </span>
          </div>

          <p className="text-center text-xs text-muted">
            Booked on {formatDate(booking.createdAt)}
          </p>
        </div>
      </div>
    </div>
  )
}
