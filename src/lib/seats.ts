import type { Seat, SeatType } from '../types'

const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
const SEATS_PER_ROW = 12

const ROW_CONFIG: Record<string, { type: SeatType; price: number }> = {
  A: { type: 'standard', price: 8.5 },
  B: { type: 'standard', price: 8.5 },
  C: { type: 'standard', price: 8.5 },
  D: { type: 'standard', price: 8.5 },
  E: { type: 'premium', price: 11 },
  F: { type: 'premium', price: 11 },
  G: { type: 'vip', price: 14.5 },
  H: { type: 'vip', price: 14.5 },
}

function isAccessibleSeat(row: string, number: number): boolean {
  return row === 'A' && (number <= 2 || number >= 11)
}

function seededRandom(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807 + 0) % 2147483647
    return s / 2147483647
  }
}

export function generateSeats(movieId: number, showtime: string): Seat[] {
  const seed = movieId * 1000 + showtime.replace(':', '').length * 7 + showtime.charCodeAt(0)
  const random = seededRandom(seed)
  const occupancyRate = 0.15 + random() * 0.1

  const seats: Seat[] = []

  for (const row of ROWS) {
    const config = ROW_CONFIG[row]
    for (let num = 1; num <= SEATS_PER_ROW; num++) {
      const accessible = isAccessibleSeat(row, num)
      const isOccupied = !accessible && random() < occupancyRate

      seats.push({
        row,
        number: num,
        type: config.type,
        price: config.price,
        status: isOccupied ? 'occupied' : accessible ? 'accessible' : 'available',
        isAccessible: accessible,
      })
    }
  }

  return seats
}

export function isAisle(seatNumber: number): boolean {
  return seatNumber === 4 || seatNumber === 8
}

export function getSeatLabel(row: string, number: number): string {
  return `${row}${number}`
}

export function formatPrice(price: number): string {
  return `£${price.toFixed(2)}`
}

export { ROWS, SEATS_PER_ROW }
