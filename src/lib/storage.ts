import type { Booking } from '../types'

const BOOKINGS_KEY = 'coengineers-cinema-bookings'

export function getBookings(): Booking[] {
  try {
    const data = localStorage.getItem(BOOKINGS_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveBooking(booking: Booking): void {
  const bookings = getBookings()
  bookings.unshift(booking)
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings))
}

export function removeBooking(id: string): void {
  const bookings = getBookings().filter((b) => b.id !== id)
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings))
}

export function getBookingById(id: string): Booking | undefined {
  return getBookings().find((b) => b.id === id)
}
