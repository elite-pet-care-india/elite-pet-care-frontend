import { useEffect, useState } from 'react'
import { Navigate, Link, useSearchParams, useNavigate } from 'react-router-dom'
import {
  CalendarDays,
  Check,
  X,
  Clock,
  Search,
  Eye,
  Bell,
  LogOut,
  LayoutDashboard,
  Menu,
  ChevronLeft,
  ChevronRight,
  Users,
} from 'lucide-react'
import { api, useAuth } from '../services/api'
import logo from '../assets/logo.webp'
import petsBottom from '../assets/hero.webp'
import Requests from './Requests'
import './Admin.css'

const statuses = ['Pending', 'Confirmed', 'Cancelled', 'Completed']

export default function Admin() {
  const { user, setUser } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const [d, setD] = useState(null)
  const [err, setErr] = useState('')
  const [f, setF] = useState({
    q: '',
    status: searchParams.get('status') || '',
  })
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)
  const [showEnquiries, setShowEnquiries] = useState(false)
  const perPage = 5

  const load = () =>
    Promise.all([
      api('/admin/bookings'),
      api('/admin/stats').catch(() => ({ total: 0, upcoming: 0, pending: 0, byService: [] })),
      api('/services').catch(() => []),
    ])
      .then(([rows, stats, config]) => setD({ rows: rows || [], stats, config }))
      .catch((e) => setErr(e.message))

  useEffect(() => {
    if (user?.admin) load()
  }, [user?.email])

  // If URL status param changes, sync filter
  useEffect(() => {
    const s = searchParams.get('status')
    if (s) {
      setF((prev) => ({ ...prev, status: s }))
      setPage(1)
    }
  }, [searchParams])

  const patch = (url, body) => {
    setErr('')
    api('/admin/' + url, 'PATCH', body).then(load).catch((e) => setErr(e.message))
  }

  if (!user?.admin) return <Navigate to="/login" replace />

  const rows = d?.rows || []
  const filtered = rows.filter((b) => {
    const q = f.q.toLowerCase()
    const matchQ =
      !q ||
      (b.details?.pet || '').toLowerCase().includes(q) ||
      (b.details?.parent || '').toLowerCase().includes(q) ||
      (b.ref || '').toLowerCase().includes(q)
    const matchS = !f.status || b.status === f.status
    return matchQ && matchS
  })

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  const total = d?.stats?.total ?? rows.length
  const confirmed = d?.stats?.upcoming ?? rows.filter((b) => b.status === 'Confirmed').length
  const pending = d?.stats?.pending ?? rows.filter((b) => b.status === 'Pending').length
  const cancelled = rows.filter((b) => b.status === 'Cancelled').length

  // Service distribution
  const serviceCounts = {}
  rows.forEach((b) => {
    const key = b.service || 'other'
    serviceCounts[key] = (serviceCounts[key] || 0) + 1
  })
  const totalForChart = rows.length || 1
  const groomingPct = Math.round(((serviceCounts.grooming || 0) / totalForChart) * 100)
  const boardingPct = Math.round(((serviceCounts.boarding || 0) / totalForChart) * 100)
  const trainingPct = Math.max(0, 100 - groomingPct - boardingPct)

  // Bell click → go to pending filter
  const goToPending = () => {
    navigate('/admin/dashboard?status=Pending')
    setF((prev) => ({ ...prev, status: 'Pending' }))
    setPage(1)
  }

  return (
    <div className="admin-shell">
      {/* ===== SIDEBAR ===== */}
      <aside className="admin-sidebar">
        <div>
          <div className="admin-brand">
            <img src={logo} alt="Elite Pet Care India" />
            <h2>ELITE PET CARE</h2>
            <small>INDIA · INTERNATIONAL PET GROOMER</small>
          </div>

          <button className="admin-nav-btn active">
            <CalendarDays size={18} /> Services Booking
          </button>
          <button
            className="admin-nav-btn"
            onClick={() => setShowEnquiries((s) => !s)}
          >
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button
            className="admin-nav-btn"
            onClick={() => api('/logout', 'POST').then(() => setUser(null))}
          >
            <LogOut size={18} /> Logout
          </button>
        </div>

        <div className="admin-pets-bottom">
          <img src={petsBottom} alt="Happy pets" />
        </div>
      </aside>

      {/* ===== MAIN ===== */}
      <main className="admin-main">
        {/* Topbar */}
        <div className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Menu size={24} style={{ color: 'var(--admin-maroon)' }} />
            <div>
              <h1>Services Booking Details</h1>
              <p>Manage all service bookings here</p>
            </div>
          </div>

          <div className="admin-topbar-right">
            {/* Notification bell - navigates to pending */}
            <button
              onClick={goToPending}
              className="bell-wrap"
              title="View pending bookings"
              style={{ border: '1px solid var(--admin-border)' }}
            >
              <Bell size={18} />
              {pending > 0 && <span className="bell-badge">{pending}</span>}
            </button>

            <div className="admin-user">
              <Users size={20} />
              <span>Admin</span>
            </div>
          </div>
        </div>

        {err && (
          <p role="alert" style={{ color: '#b91c1c', marginBottom: 12 }}>
            {err}
          </p>
        )}

        {!d ? (
          <p>Loading…</p>
        ) : (
          <>
            {/* ===== ALL BOOKINGS CARD ===== */}
            <section className="admin-card" style={{ marginBottom: 22 }}>
              <div className="admin-card-title">
                <h2>
                  <CalendarDays size={22} /> All Bookings
                </h2>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <div style={{ position: 'relative' }}>
                    <Search
                      size={15}
                      style={{
                        position: 'absolute',
                        left: 10,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: '#78716c',
                      }}
                    />
                    <input
                      placeholder="Search by pet name, customer..."
                      value={f.q}
                      onChange={(e) => {
                        setF({ ...f, q: e.target.value })
                        setPage(1)
                      }}
                      style={{
                        padding: '8px 12px 8px 32px',
                        borderRadius: 10,
                        border: '1px solid var(--admin-border)',
                        background: '#fff',
                        fontSize: 14,
                        minWidth: 230,
                      }}
                    />
                  </div>

                  <select
                    value={f.status}
                    onChange={(e) => {
                      setF({ ...f, status: e.target.value })
                      setPage(1)
                    }}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 10,
                      border: '1px solid var(--admin-border)',
                      background: '#fff',
                      fontSize: 14,
                      fontWeight: 600,
                      color: 'var(--admin-maroon)',
                    }}
                  >
                    <option value="">All Status</option>
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Pet Name</th>
                      <th>Service Type</th>
                      <th>Customer Name</th>
                      <th>Booking Date</th>
                      <th>Time Slot</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((b, idx) => (
                      <tr key={b.ref || idx}>
                        <td>{(page - 1) * perPage + idx + 1}</td>

                        {/* Pet name only - no image */}
                        <td>
                          <span style={{ fontWeight: 600 }}>
                            {b.details?.pet || 'Pet'}
                          </span>
                        </td>

                        <td style={{ textTransform: 'capitalize' }}>
                          {b.service || 'Grooming'}
                        </td>
                        <td>{b.details?.parent || 'Customer'}</td>
                        <td>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                            <CalendarDays size={14} /> {b.date || '-'}
                          </span>
                        </td>
                        <td>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                            <Clock size={14} /> {b.time || '-'}
                          </span>
                        </td>

                        {/* Inline status updater */}
                        <td>
                          <select
                            value={b.status}
                            onChange={(e) => patch('bookings/' + b.ref, { status: e.target.value })}
                            className={`status-pill status-${b.status}`}
                            style={{
                              border: 'none',
                              cursor: 'pointer',
                              fontWeight: 600,
                              padding: '4px 10px',
                            }}
                          >
                            {statuses.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td>
                          <button
                            className="btn-view"
                            onClick={() => setSelected(b)}
                          >
                            <Eye size={14} /> View
                          </button>
                        </td>
                      </tr>
                    ))}
                    {!paginated.length && (
                      <tr>
                        <td colSpan={8} style={{ textAlign: 'center', padding: 24 }}>
                          No bookings match.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Footer pagination */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 12,
                  fontSize: 13,
                  color: '#78716c',
                }}
              >
                <span>
                  Showing {filtered.length ? (page - 1) * perPage + 1 : 0} to{' '}
                  {Math.min(page * perPage, filtered.length)} of {filtered.length} bookings
                </span>

                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    style={{
                      border: '1px solid var(--admin-border)',
                      background: '#fff',
                      borderRadius: 8,
                      padding: '4px 8px',
                      cursor: 'pointer',
                    }}
                  >
                    <ChevronLeft size={14} />
                  </button>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      style={{
                        border: 'none',
                        borderRadius: 8,
                        padding: '5px 10px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        background: page === i + 1 ? 'var(--admin-maroon)' : '#fff',
                        color: page === i + 1 ? '#fff' : 'var(--admin-maroon)',
                      }}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    style={{
                      border: '1px solid var(--admin-border)',
                      background: '#fff',
                      borderRadius: 8,
                      padding: '4px 8px',
                      cursor: 'pointer',
                    }}
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </section>

            {/* ===== DASHBOARD OVERVIEW ===== */}
            <section className="admin-card" style={{ marginBottom: 22 }}>
              <div className="admin-card-title">
                <h2>
                  <LayoutDashboard size={22} /> Dashboard Overview
                </h2>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--admin-maroon)' }}>
                  📅 This Month
                </span>
              </div>

              <div className="stats-grid">
                <div className="stat-box">
                  <div className="stat-icon maroon">
                    <CalendarDays size={24} />
                  </div>
                  <div>
                    <div className="stat-label">Total Bookings</div>
                    <div className="stat-value">{total}</div>
                  </div>
                </div>

                <div className="stat-box">
                  <div className="stat-icon gold">
                    <Check size={24} />
                  </div>
                  <div>
                    <div className="stat-label">Confirmed Bookings</div>
                    <div className="stat-value">{confirmed}</div>
                  </div>
                </div>

                <div className="stat-box">
                  <div className="stat-icon maroon">
                    <Clock size={24} />
                  </div>
                  <div>
                    <div className="stat-label">Pending Bookings</div>
                    <div className="stat-value">{pending}</div>
                  </div>
                </div>

                <div className="stat-box">
                  <div className="stat-icon gold">
                    <X size={24} />
                  </div>
                  <div>
                    <div className="stat-label">Cancelled Bookings</div>
                    <div className="stat-value">{cancelled}</div>
                  </div>
                </div>
              </div>

              {/* Bottom 3 widgets */}
              <div className="admin-bottom-grid">
                {/* Service Distribution */}
                <div>
                  <h3
                    style={{
                      fontSize: 18,
                      color: 'var(--admin-maroon)',
                      marginBottom: 12,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    🥧 Service Distribution
                  </h3>

                  <div className="donut-wrap">
                    <div
                      className="donut"
                      style={{
                        background: `conic-gradient(
                          var(--admin-maroon) 0% ${groomingPct}%,
                          var(--admin-gold) ${groomingPct}% ${groomingPct + boardingPct}%,
                          #2563eb ${groomingPct + boardingPct}% 100%
                        )`,
                      }}
                    >
                      <div className="donut-center">
                        {groomingPct}%<br />
                        <span style={{ fontSize: 12 }}>Grooming</span>
                      </div>
                    </div>

                    <div className="legend">
                      <p>
                        <span
                          className="legend-dot"
                          style={{ background: 'var(--admin-maroon)' }}
                        />
                        Grooming <b style={{ marginLeft: 'auto' }}>{groomingPct}%</b>
                      </p>
                      <p>
                        <span
                          className="legend-dot"
                          style={{ background: 'var(--admin-gold)' }}
                        />
                        Boarding <b style={{ marginLeft: 'auto' }}>{boardingPct}%</b>
                      </p>
                      <p>
                        <span
                          className="legend-dot"
                          style={{ background: '#2563eb' }}
                        />
                        Training <b style={{ marginLeft: 'auto' }}>{trainingPct}%</b>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Upcoming Bookings */}
                <div>
                  <h3
                    style={{
                      fontSize: 18,
                      color: 'var(--admin-maroon)',
                      marginBottom: 12,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span>📅 Upcoming Bookings</span>
                    <Link
                      to="/admin/dashboard"
                      style={{
                        fontSize: 13,
                        color: 'var(--admin-maroon)',
                        textDecoration: 'underline',
                      }}
                    >
                     
                    </Link>
                  </h3>

                  {rows.slice(0, 3).map((b, i) => (
                    <div key={i} className="upcoming-item">
                      <div>
                        <b>
                          {b.details?.pet || 'Pet'} – {b.service}
                        </b>
                        <div style={{ fontSize: 12, color: '#78716c' }}>
                          {b.date} · {b.time}
                        </div>
                      </div>
                      <span className={`status-pill status-${b.status}`}>
                        {b.status}
                      </span>
                    </div>
                  ))}
                  {!rows.length && (
                    <p style={{ fontSize: 14 }}>No upcoming bookings.</p>
                  )}
                </div>

                {/* Recent Activities */}
                <div>
                  <h3
                    style={{
                      fontSize: 18,
                      color: 'var(--admin-maroon)',
                      marginBottom: 12,
                    }}
                  >
                    🔔 Recent Activities
                  </h3>

                  {rows.slice(0, 3).map((b, i) => (
                    <div key={i} className="activity-item">
                      <span className="activity-dot" />
                      <div style={{ flex: 1 }}>
                        New booking received from <b>{b.details?.parent || 'Customer'}</b>
                      </div>
                      <small style={{ color: '#78716c' }}>
                        {i === 0 ? '2 hours ago' : i === 1 ? '3 hours ago' : '5 hours ago'}
                      </small>
                    </div>
                  ))}
                  {!rows.length && (
                    <p style={{ fontSize: 14 }}>No recent activity.</p>
                  )}
                </div>
              </div>
            </section>

            {showEnquiries && (
              <div style={{ marginTop: 20 }}>
                <Requests />
              </div>
            )}
          </>
        )}
      </main>

      {/* ===== VIEW / RESCHEDULE MODAL ===== */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            zIndex: 100,
            display: 'grid',
            placeItems: 'center',
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="admin-card"
            style={{ maxWidth: 520, width: '100%', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div className="admin-card-title">
              <h2>Booking Details</h2>
              <button
                onClick={() => setSelected(null)}
                style={{
                  border: 'none',
                  background: 'var(--admin-maroon)',
                  color: '#fff',
                  borderRadius: 8,
                  padding: '6px 12px',
                  cursor: 'pointer',
                }}
              >
                Close
              </button>
            </div>

            <p>
              <b>Reference:</b> {selected.ref}
            </p>
            <p>
              <b>Service:</b> {selected.service}{' '}
              {selected.package ? `· ${selected.package}` : ''}
            </p>
            <p>
              <b>Date & Time:</b> {selected.date} · {selected.time}
            </p>
            <p>
              <b>Total:</b>{' '}
              {selected.total != null ? `₹${selected.total}` : 'Price on request'}
            </p>
            <p>
              <b>Advance:</b>{' '}
              {selected.payment
                ? `₹${selected.advance} (${selected.payment})`
                : 'Unpaid'}
            </p>

            <hr style={{ margin: '12px 0', borderColor: 'var(--admin-border)' }} />

            {Object.entries(selected.details || {}).map(([k, v]) => (
              <p key={k} style={{ fontSize: 14 }}>
                <b style={{ textTransform: 'capitalize' }}>{k}:</b> {String(v)}
              </p>
            ))}

            <hr style={{ margin: '12px 0', borderColor: 'var(--admin-border)' }} />

            <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>
              Update Status
              <select
                value={selected.status}
                onChange={(e) => {
                  patch('bookings/' + selected.ref, { status: e.target.value })
                  setSelected({ ...selected, status: e.target.value })
                }}
                style={{
                  display: 'block',
                  marginTop: 6,
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: 10,
                  border: '1px solid var(--admin-border)',
                }}
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      )}
    </div>
  )
}