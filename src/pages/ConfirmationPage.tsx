import { useParams, Link } from 'react-router'
import { getBookingById } from '../lib/storage'
import { ConfirmationTicket } from '../components/booking/ConfirmationTicket'
import { Button } from '../components/ui/Button'

export function ConfirmationPage() {
  const { id } = useParams()
  const booking = id ? getBookingById(id) : undefined

  if (!booking) {
    return (
      <div className="page-enter py-20 text-center">
        <p className="text-lg text-muted">Booking not found.</p>
        <Link to="/" className="mt-4 inline-block text-orange hover:text-orange-hover">
          Back to films
        </Link>
      </div>
    )
  }

  return (
    <div className="page-enter space-y-8 py-4">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/20">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-8 w-8 text-success">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold sm:text-3xl">Booking Confirmed!</h1>
        <p className="mt-2 text-muted">Your tickets are ready. Enjoy the film!</p>
      </div>

      <ConfirmationTicket booking={booking} />

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Link to="/">
          <Button variant="primary">Book Another Film</Button>
        </Link>
        <Link to="/bookings">
          <Button variant="secondary">View My Bookings</Button>
        </Link>
      </div>
    </div>
  )
}
