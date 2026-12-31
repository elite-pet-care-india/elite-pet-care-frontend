import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { services } from '../data/services'

// Use full backend URL in production (Render), relative /api locally
const API_BASE =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? '' : 'https://elite-pet-care-backend.onrender.com')

export async function api(url, method = 'GET', body) {
  const r = await fetch(API_BASE + '/api' + url, {
    method,
    credentials: 'include', // sends session cookie for req.user
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  }).catch(() => null)

  const j = await r?.json().catch(() => null)

  if (!r?.ok || !j) {
    const err = Error(j?.error || 'The server is unreachable. Please try again.')
    err.status = r?.status || 0
    throw err
  }
  return j
}

const Auth = createContext()
export const useAuth = () => useContext(Auth)

export function AuthProvider({ children }) {
  const [state, set] = useState(null)
  const setUser = (user) => set((s) => ({ ...s, user }))

  // Function to manually refresh user (used after Google login inside popup)
  const refreshUser = async () => {
    try {
      const me = await api('/me')
      setUser(me?.user || null)
      return me?.user || null
    } catch {
      return null
    }
  }

  useEffect(() => {
    ;(async () => {
      const [me, config, list] = await Promise.all(
        [api('/me'), api('/config'), api('/services')].map((p) => p.catch(() => null))
      )
      list?.forEach((x) => {
        const s = services[x.key]
        if (!s) return
        s.price = x.price
        x.packages.forEach((p, i) => {
          if (s.packages?.[i]) s.packages[i][1] = p.price
        })
      })
      set({ user: me?.user, clientId: config?.googleClientId })
    })()
  }, [])

  if (!state)
    return (
      <p role="status" className="p-10 text-center">
        Loading…
      </p>
    )

  return (
    <Auth.Provider value={{ ...state, setUser, refreshUser }}>
      {children}
    </Auth.Provider>
  )
}

export function GoogleButton({ onSuccess } = {}) {
  const { clientId, setUser } = useAuth()
  const ref = useRef(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    if (!clientId)
      return setErr('Sign-in is unavailable. Check that the server is running.')

    const draw = () => {
      google.accounts.id.initialize({
        client_id: clientId,
        callback: async ({ credential }) => {
          try {
            const res = await api('/auth/google', 'POST', { credential })
            setUser(res.user)
            onSuccess?.(res.user)
          } catch (e) {
            setErr(e.message)
          }
        },
      })
      google.accounts.id.renderButton(ref.current, {
        theme: 'outline',
        size: 'large',
        shape: 'pill',
        text: 'continue_with',
      })
    }

    if (window.google) return draw()
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.onload = draw
    s.onerror = () => setErr('Could not load Google sign-in')
    document.head.append(s)
  }, [clientId])

  return (
    <div>
      <div ref={ref} />
      {err && <p role="alert">{err}</p>}
    </div>
  )
}