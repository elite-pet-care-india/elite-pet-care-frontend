import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { X, ArrowRight, CircleCheck, LogIn } from 'lucide-react'
import { api, useAuth, GoogleButton } from '../services/api'
import photo from '../assets/grooming.webp'

const choices = [
  ['grooming', 'Grooming'],
  ['boarding', 'Boarding'],
  ['birthday', 'Birthday Celebration'],
  ['training', 'Training'],
  ['playtime', 'Playtime'],
]
let shown = false

export default function WelcomePopup() {
  const ref = useRef(null)
  const { pathname } = useLocation()
  const { user } = useAuth()

  const [done, setDone] = useState(null)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [needLogin, setNeedLogin] = useState(false)
  const [form, setForm] = useState({ parent: '', mobile: '', pet: '', service: '' })

  useEffect(() => {
    if (pathname !== '/') { ref.current?.close(); return }
    if (!shown) { shown = true; ref.current.showModal() }
  }, [pathname])

  // Restore pending enquiry after login
  useEffect(() => {
    const pending = sessionStorage.getItem('pending-enquiry')
    if (!pending) return
    const data = JSON.parse(pending)
    setForm(data)
    if (user) {
      sessionStorage.removeItem('pending-enquiry')
      submitData(data)
    }
  }, [user])

  const submitData = async data => {
    setErr(''); setBusy(true)
    try {
      await api('/enquiries', 'POST', data)
      setDone(data)
      setNeedLogin(false)
    } catch (x) {
      if (x.status === 401) {
        sessionStorage.setItem('pending-enquiry', JSON.stringify(data))
        setNeedLogin(true)
      } else {
        setErr(x.message)
      }
    }
    setBusy(false)
  }

  const submit = async e => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    setForm(data)

    if (!user) {
      sessionStorage.setItem('pending-enquiry', JSON.stringify(data))
      setNeedLogin(true)
      return
    }
    submitData(data)
  }

  const bookNow = () => {
    const { service, ...details } = done
    sessionStorage.setItem('draft-' + service, JSON.stringify(details))
    location.assign('/book?service=' + service)
  }

  return (
    <dialog
      ref={ref}
      aria-label="Book your pet's care"
      onClick={e => e.target === ref.current && ref.current.close()}
      className="m-auto max-h-[92dvh] w-[min(56rem,94vw)] overflow-y-auto rounded-3xl border border-gold bg-ivory p-0 shadow-2xl backdrop:bg-black/50"
    >
      <div className="relative grid md:grid-cols-2">
        <button
          type="button" aria-label="Close"
          onClick={() => ref.current.close()}
          className="absolute right-3 top-3 z-10 rounded-full border border-gold bg-ivory p-2 text-maroon"
        >
          <X size={20} />
        </button>

        <img src={photo} alt="Happy golden retriever" className="h-52 w-full object-cover md:h-full" />

        {done ? (
          <div role="status" className="flex flex-col items-center justify-center gap-4 p-8 text-center">
            <CircleCheck size={64} className="text-gold" />
            <h2 className="text-3xl">Request sent successfully!</h2>
            <p>Thank you, {done.parent}. We will call you to confirm your appointment.</p>
            <button type="button" className="btn" onClick={() => ref.current.close()}>Done</button>
            <button type="button" className="underline" onClick={bookNow}>
              Choose date and time now
            </button>
          </div>

        ) : needLogin ? (
          <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
            <LogIn size={56} className="text-gold" />
            <h2 className="text-3xl">Sign in to continue</h2>
            <p>Please sign in so we can send you confirmation updates.</p>
            <div className="flex justify-center"><GoogleButton /></div>
            <a href="/login" className="underline">Sign in with email</a>
            <button type="button" className="underline" onClick={() => setNeedLogin(false)}>
              Back to form
            </button>
            {err && <p role="alert" className="text-red-700">{err}</p>}
          </div>

        ) : (
          <form onSubmit={submit} className="space-y-3 p-6 md:p-8">
            <h2 className="pr-8 text-3xl">Book Your Pet&rsquo;s Care</h2>
            <p>Tell us what your pet needs, and we&rsquo;ll help you plan a visit.</p>

            <label className="block">Owner name
              <input name="parent" required className="field" defaultValue={form.parent} />
            </label>
            <label className="block">Mobile number
              <input name="mobile" type="tel" required className="field" defaultValue={form.mobile} />
            </label>
            <label className="block">Pet name
              <input name="pet" required className="field" defaultValue={form.pet} />
            </label>
            <label className="block">Service
              <select name="service" required defaultValue={form.service || ''} className="field">
                <option value="" disabled>Select a service</option>
                {choices.map(([k, n]) => <option key={k} value={k}>{n}</option>)}
              </select>
            </label>

            {err && <p role="alert" className="text-red-700">{err}</p>}
            <button className="btn w-full" disabled={busy}>
              {busy ? 'Sending...' : 'Send Request'}<ArrowRight size={18} />
            </button>
          </form>
        )}
      </div>
    </dialog>
  )
}