import type { Seat } from '../../types'
import { getSeatLabel, formatPrice } from '../../lib/seats'
import { Button } from '../ui/Button'

interface SeatSummaryProps {
  selectedSeats: Seat[]
  onClear: () => void
  onConfirm: () => void
}

export function SeatSummary({ selectedSeats, onClear, onConfirm }: SeatSummaryProps) {
  const total = selectedSeats.reduce((sum, seat) => sum + seat.price, 0)

  if (selectedSeats.length === 0) {
    return (
      <div className="rounded-[var(--radius-card)] bg-surface p-6 text-center">
        <p className="text-muted">Select your seats to continue</p>
      </div>
    )
  }

  return (
    <div className="rounded-[var(--radius-card)] bg-surface p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold">Your Seats</h3>
        <button
          onClick={onClear}
          className="text-sm text-muted hover:text-error transition-colors cursor-pointer"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-2">
        {selectedSeats.map((seat) => (
          <div
            key={`${seat.row}${seat.number}`}
            className="flex items-center justify-between text-sm"
          >
            <span>
              <span className="font-medium text-white">
                {getSeatLabel(seat.row, seat.number)}
              </span>
              <span className="ml-2 capitalize text-muted">{seat.type}</span>
            </span>
            <span className="text-white">{formatPrice(seat.price)}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-4">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold">Total</span>
          <span className="text-xl font-bold text-orange">{formatPrice(total)}</span>
        </div>
      </div>

      <Button onClick={onConfirm} className="w-full" size="lg">
        Confirm Booking
      </Button>
    </div>
  )
}
