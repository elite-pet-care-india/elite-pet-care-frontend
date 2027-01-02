import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Clock, ArrowLeft, PawPrint } from 'lucide-react'
import { api, useAuth } from '../services/api'

export default function MyBookings() {
  const { user } = useAuth()
  const [rows, setRows] = useState(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    if (!user) return
    api('/my-bookings')
      .then(setRows)
      .catch((e) => setErr(e.message))
  }, [user])

  if (!user) {
    return (
      <div className="wrap py-12 text-center">
        <h2 className="text-3xl">Please sign in</h2>
        <p className="mt-2">You need to login to view your booking history.</p>
        <Link to="/login" className="btn mt-4">
          Sign In
        </Link>
      </div>
    )
  }

  return (
    <div className="wrap space-y-6 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl">My Bookings</h1>
        <Link to="/" className="btn inline-flex items-center gap-2 !py-2">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>

      <p className="text-stone-700">
        Hello <b className="text-maroon">{user.name}</b>, here is your booking history.
      </p>

      {err && <p className="text-red-700">{err}</p>}

      {!rows ? (
        <p>Loading…</p>
      ) : rows.length === 0 ? (
        <div className="card text-center">
          <PawPrint size={36} className="mx-auto text-gold" />
          <p className="mt-2 text-lg">You have no bookings yet.</p>
          <Link to="/book" className="btn mt-4">
            Book Appointment
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {rows.map((b) => (
            <div key={b.ref} className="card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl text-maroon">
                  {b.service} {b.package ? `· ${b.package}` : ''}
                </h3>
                <span
                  className={`rounded-full px-3 py-1 text-sm font-bold ${
                    b.status === 'Confirmed'
                      ? 'bg-green-100 text-green-800'
                      : b.status === 'Cancelled'
                      ? 'bg-gray-200 text-gray-700'
                      : b.status === 'Completed'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-orange-100 text-orange-800'
                  }`}
                >
                  {b.status}
                </span>
              </div>

              <p className="mt-1 text-sm text-stone-600">
                Reference: <b>{b.ref}</b>
              </p>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <p className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-maroon" /> Date: {b.date}
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={16} className="text-maroon" /> Time: {b.time}
                </p>
                {b.end_date && (
                  <p>
                    Check-out: {b.end_date} {b.end_time}
                  </p>
                )}
                <p>
                  Pet: <b>{b.details?.pet}</b>
                </p>
                <p>
                  Total: {b.total != null ? `₹${b.total}` : 'Price on request'}
                </p>
                <p>
                  Advance:{' '}
                  {b.payment_status === 'Paid'
                    ? `₹${b.advance} (Paid)`
                    : `₹${b.advance} (Unpaid)`}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}