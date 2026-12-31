import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, PawPrint, ChevronDown } from 'lucide-react'
import { services, contact } from '../data/services'
import { api, useAuth } from '../services/api'
import logo from '../assets/logo.webp'

export default function Layout() {
  const { user, setUser } = useAuth()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    document.activeElement?.blur()
    scrollTo(0, 0)
  }, [pathname])

  const link = (to, t) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive ? 'border-b-2 border-maroon font-bold text-maroon' : ''
      }
    >
      {t}
    </NavLink>
  )

  return (
    <>
      <header className="sticky top-0 z-50 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3">
        <Link to="/" className="shrink-0">
          <img
            src={logo}
            alt="Elite Pet Care India, International Pet Groomer"
            className="h-24 w-auto"
          />
        </Link>

        <button
          className="lg:hidden"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Menu />
        </button>

        <nav
          className={`${
            open ? 'flex' : 'hidden'
          } w-full flex-col gap-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6`}
        >
          {link('/', 'Home')}

          <div className="group relative">
            <button className="flex items-center gap-1">
              Services <ChevronDown size={16} />
            </button>
            <div className="menu card z-20 hidden w-60 flex-col gap-2 !bg-white group-focus-within:flex group-hover:flex lg:absolute">
              {Object.entries(services).map(([k, s]) => (
                <Link key={k} to={'/' + k}>
                  {s.name}
                </Link>
              ))}
            </div>
          </div>

          {link('/gallery', 'Gallery')}

          {user ? (
            <>
              <span className="font-bold text-maroon">Hi, {user.name}</span>
              {user.admin && link('/admin/dashboard', 'Dashboard')}
              <button
                type="button"
                className="text-left"
                onClick={() => api('/logout', 'POST').then(() => setUser(null))}
              >
                Logout
              </button>
            </>
          ) : (
            link('/login', 'Login')
          )}

          <Link to="/book" className="btn">
            <PawPrint size={18} /> Book Appointment
          </Link>
        </nav>
      </header>

      <main key={pathname} className="page">
        <Outlet />
      </main>

      <footer className="bg-maroon p-8 text-center text-white">
        <p className="text-2xl">Elite Pet Care India · International Pet Groomer</p>
        <p>
          {contact.phone} · {contact.email} · {contact.address}
        </p>
        <p>
          {contact.instagram ? (
            <a href={contact.instagram}>Instagram</a>
          ) : (
            '[Instagram Profile]'
          )}
        </p>
      </footer>
    </>
  )
}