import { useState, useCallback } from 'react'
import { Link } from 'react-router'
import { getBookings, removeBooking } from '../lib/storage'
import { BookingCard } from '../components/booking/BookingCard'
import { Button } from '../components/ui/Button'

export function MyBookingsPage() {
  const [bookings, setBookings] = useState(getBookings())

  const handleCancel = useCallback((id: string) => {
    removeBooking(id)
    setBookings(getBookings())
  }, [])

  return (
    <div className="page-enter space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">
          My <span className="text-orange">Bookings</span>
        </h1>
        <p className="mt-1 text-muted">
          {bookings.length === 0
            ? 'No bookings yet'
            : `${bookings.length} booking${bookings.length !== 1 ? 's' : ''}`}
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="rounded-[var(--radius-card)] bg-surface p-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-surface">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8 text-muted">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
            </svg>
          </div>
          <p className="text-muted">You haven&apos;t booked any films yet.</p>
          <Link to="/" className="mt-4 inline-block">
            <Button>Browse Films</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  )
}
