import Requests from './Requests'
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { api, useAuth } from '../services/api'
import { services } from '../data/services'

const statuses = ['Pending', 'Confirmed', 'Cancelled', 'Completed']
const list = (v) => v.split(',').map((x) => x.trim()).filter(Boolean)

export default function Admin() {
  const { user, setUser } = useAuth()
  const [d, setD] = useState(null)
  const [f, setF] = useState({ q: '', date: '', service: '', status: '' })
  const [err, setErr] = useState('')

  const load = () =>
    Promise.all([
      api('/admin/bookings?' + new URLSearchParams(f)),
      api('/admin/stats'),
      api('/services'),
    ])
      .then(([rows, stats, config]) => setD({ rows, stats, config }))
      .catch((e) => setErr(e.message))

  useEffect(() => {
    if (user?.admin) load()
  }, [user?.email, f.q, f.date, f.service, f.status])

  const patch = (url, body) => {
    setErr('')
    api('/admin/' + url, 'PATCH', body).then(load).catch((e) => setErr(e.message))
  }

  const form = (fn) => (e) => {
    e.preventDefault()
    fn(Object.fromEntries(new FormData(e.target)))
  }

  if (!user?.admin) return <Navigate to="/login" replace />

  const select = (k, label, opts) => (
    <label>
      {label}
      <select
        className="field"
        value={f[k]}
        onChange={(e) => setF({ ...f, [k]: e.target.value })}
      >
        <option value="">All</option>
        {opts.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  )

  return (
    <div className="wrap space-y-6">
      <h1 className="text-4xl">Admin Dashboard</h1>
      <button
        className="btn"
        onClick={() => api('/logout', 'POST').then(() => setUser(null))}
      >
        Logout
      </button>

      {err && (
        <p role="alert" className="text-red-700">
          {err}
        </p>
      )}

      {!d ? (
        <p>Loading…</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ['Total bookings', d.stats.total],
              ['Upcoming confirmed', d.stats.upcoming],
              ['Pending', d.stats.pending],
            ].map(([t, n]) => (
              <div key={t} className="card">
                <p>{t}</p>
                <p className="text-3xl text-maroon">{n}</p>
              </div>
            ))}
            <div className="card text-base">
              By service
              {d.stats.byService.map((x) => (
                <p key={x._id}>
                  {x._id}: {x.count}
                </p>
              ))}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-4">
            <label>
              Search
              <input
                className="field"
                value={f.q}
                onChange={(e) => setF({ ...f, q: e.target.value })}
              />
            </label>
            <label>
              Date
              <input
                type="date"
                className="field"
                value={f.date}
                onChange={(e) => setF({ ...f, date: e.target.value })}
              />
            </label>
            {select('service', 'Service', Object.keys(services))}
            {select('status', 'Status', statuses)}
          </div>

          {!d.rows.length && <p>No bookings match.</p>}

          {d.rows.map((b) => (
            <details key={b.ref} className="card">
              <summary className="cursor-pointer">
                {b.date} {b.time} · {b.service} · {b.details.parent} · {b.details.pet} ·{' '}
                <b>{b.status}</b>
              </summary>

              <p className="font-bold">
                Advance: {b.payment ? '₹' + b.advance + ' (' + b.payment + ')' : 'none'}
              </p>
              <p>
                {b.ref} · {b.package} · {b.total == null ? 'Price on request' : '₹' + b.total}
              </p>

              {Object.entries(b.details).map(([k, v]) => (
                <p key={k} className="text-base">
                  {k}: {v}
                </p>
              ))}

              <label>
                Status
                <select
                  className="field"
                  value={b.status}
                  onChange={(e) => patch('bookings/' + b.ref, { status: e.target.value })}
                >
                  {statuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>

              <form
                className="mt-3 flex flex-wrap gap-3"
                onSubmit={form((v) => patch('bookings/' + b.ref, v))}
              >
                {(b.service === 'boarding'
                  ? ['date', 'time', 'endDate', 'endTime']
                  : ['date', 'time']
                ).map((k) => (
                  <input
                    key={k}
                    name={k}
                    aria-label={k}
                    type={k.endsWith('ate') ? 'date' : 'time'}
                    defaultValue={b[k]}
                    className="field !w-auto"
                  />
                ))}
                <button className="btn">Reschedule</button>
              </form>

              {b.status !== 'Cancelled' && (
                <button
                  className="mt-3 underline"
                  onClick={() =>
                    confirm('Cancel this booking?') &&
                    patch('bookings/' + b.ref, { status: 'Cancelled' })
                  }
                >
                  Cancel booking
                </button>
              )}
            </details>
          ))}

          <Requests />
        </>
      )}
    </div>
  )
}