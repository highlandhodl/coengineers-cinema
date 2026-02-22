import { BrowserRouter, Routes, Route } from 'react-router'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { HomePage } from './pages/HomePage'
import { MoviePage } from './pages/MoviePage'
import { SeatSelectionPage } from './pages/SeatSelectionPage'
import { ConfirmationPage } from './pages/ConfirmationPage'
import { MyBookingsPage } from './pages/MyBookingsPage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-dvh flex-col">
        <Header />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movie/:id" element={<MoviePage />} />
            <Route path="/movie/:id/seats" element={<SeatSelectionPage />} />
            <Route path="/booking/:id" element={<ConfirmationPage />} />
            <Route path="/bookings" element={<MyBookingsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
