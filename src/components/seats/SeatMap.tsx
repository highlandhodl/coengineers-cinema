import type { Seat } from '../../types'
import { cn } from '../../lib/utils'
import { isAisle, getSeatLabel, ROWS } from '../../lib/seats'

interface SeatMapProps {
  seats: Seat[]
  onSeatClick: (row: string, number: number) => void
  maxSeats: number
  selectedCount: number
}

export function SeatMap({ seats, onSeatClick, maxSeats, selectedCount }: SeatMapProps) {
  const seatsByRow = ROWS.map((row) => ({
    row,
    seats: seats.filter((s) => s.row === row),
  }))

  return (
    <div className="w-full overflow-x-auto">
      <div className="mx-auto min-w-[480px] max-w-2xl space-y-6 px-4 pb-4">
        {/* Screen */}
        <div className="relative mb-8">
          <div className="mx-auto h-2 w-3/4 rounded-b-full bg-gradient-to-r from-transparent via-orange to-transparent" />
          <div className="mx-auto h-8 w-3/4 rounded-b-[50%] bg-gradient-to-b from-orange/20 to-transparent" />
          <p className="text-center text-xs font-medium tracking-[0.3em] text-muted uppercase">
            Screen
          </p>
        </div>

        {/* Seat rows */}
        <div className="space-y-1.5">
          {seatsByRow.map(({ row, seats: rowSeats }) => (
            <div key={row} className="flex items-center gap-2">
              <span className="w-6 text-center text-xs font-bold text-muted">
                {row}
              </span>
              <div className="flex flex-1 justify-center gap-1">
                {rowSeats.map((seat) => (
                  <div key={`${seat.row}${seat.number}`} className="flex">
                    <button
                      disabled={
                        seat.status === 'occupied' ||
                        (seat.status === 'available' && selectedCount >= maxSeats) ||
                        (seat.status === 'accessible' && selectedCount >= maxSeats)
                      }
                      onClick={() => onSeatClick(seat.row, seat.number)}
                      title={`${getSeatLabel(seat.row, seat.number)} - ${seat.type} - £${seat.price.toFixed(2)}`}
                      className={cn(
                        'h-7 w-7 rounded-t-lg text-[10px] font-medium transition-all duration-150 cursor-pointer sm:h-8 sm:w-8',
                        seat.status === 'occupied' &&
                          'cursor-not-allowed bg-seat-occupied text-transparent',
                        seat.status === 'selected' &&
                          seat.type === 'standard' &&
                          'bg-seat-standard text-white ring-2 ring-white scale-110',
                        seat.status === 'selected' &&
                          seat.type === 'premium' &&
                          'bg-seat-premium text-white ring-2 ring-white scale-110',
                        seat.status === 'selected' &&
                          seat.type === 'vip' &&
                          'bg-seat-vip text-white ring-2 ring-white scale-110',
                        (seat.status === 'available' || seat.status === 'accessible') &&
                          seat.type === 'standard' &&
                          'bg-seat-standard/30 text-muted hover:bg-seat-standard/60',
                        (seat.status === 'available' || seat.status === 'accessible') &&
                          seat.type === 'premium' &&
                          'bg-seat-premium/30 text-muted hover:bg-seat-premium/60',
                        (seat.status === 'available' || seat.status === 'accessible') &&
                          seat.type === 'vip' &&
                          'bg-seat-vip/30 text-muted hover:bg-seat-vip/60',
                        seat.isAccessible && seat.status !== 'selected' && 'ring-1 ring-dashed ring-muted',
                        selectedCount >= maxSeats &&
                          seat.status !== 'selected' &&
                          seat.status !== 'occupied' &&
                          'opacity-30'
                      )}
                    >
                      {seat.isAccessible && seat.status !== 'selected' ? '♿' : seat.number}
                    </button>
                    {isAisle(seat.number) && <div className="w-3 sm:w-4" />}
                  </div>
                ))}
              </div>
              <span className="w-6 text-center text-xs font-bold text-muted">
                {row}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
