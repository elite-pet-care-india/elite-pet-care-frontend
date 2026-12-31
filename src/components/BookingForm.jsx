import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { User, Phone, Mail, PawPrint, Dog, Clock, Users, Scissors, CalendarDays, Star } from 'lucide-react'
import { api, useAuth, GoogleButton } from '../services/api'
import { options } from '../data/options'

const icons = { parent: User, mobile: Phone, email: Mail, pet: PawPrint, breed: Dog, age: Clock, gender: Users, groomingService: Scissors, date: CalendarDays, time: Clock }
const holders = { parent: 'Enter your full name', mobile: 'Enter mobile number', email: 'Enter your email', pet: 'Enter pet name', requirements: 'Enter any special care instructions' }
const optional = ['email', 'age', 'groomingService']
const loadCheckout = () => new Promise((ok, no) => { if (window.Razorpay) return ok(); const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'; s.onload = ok; s.onerror = () => no(Error('Could not load the payment page')); document.head.append(s) })
const input = 'mt-1 w-full rounded-xl border border-gold/50 bg-white px-3 py-1.5 transition hover:border-gold'

export default function BookingForm({ id, s, pkg }) {
  const { user } = useAuth()
  const [slots, setSlots] = useState(null)
  const [v, setV] = useState({})
  const [ask, setAsk] = useState(false)
  const [advance, setAdvance] = useState('500')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState(null)
  const [done, setDone] = useState(null)
  const [tried, setTried] = useState(false)

  const data = { ...v, package: v.package || pkg || '', email: v.email ?? user?.email ?? '', mobile: v.mobile ?? user?.phone ?? '' }
  if (id === 'training') data.time = '07:00'

  // Clear draft when component mounts (on page refresh)
  useEffect(() => {
    sessionStorage.removeItem('draft-' + id)
    sessionStorage.removeItem('adv-' + id)
  }, [id])

  useEffect(() => {
    setSlots(null)
    if (data.date) api(`/slots?service=${id}&date=${data.date}`).then(setSlots).catch(e => setMsg(e.message))
  }, [id, data.date, busy])

  useEffect(() => { sessionStorage.removeItem('returnTo') }, [])

  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })
  const fields = s.fields.split(';').map(f => { const [n, label, t = 'text'] = f.split('|'); return { n, label, t: t.replace('?', ''), req: !t.endsWith('?') && !optional.includes(n) } })

  // Price calculation
  const chosen = s.packages?.find(p => p[0] === data.package)
  const total = s.packages ? chosen?.[1] : s.price

  const advanceOptions = []
  if (total == null || total >= 500) advanceOptions.push(500)
  if (total == null || total > 1000) advanceOptions.push(1000)
  if (total != null && !advanceOptions.includes(total)) advanceOptions.push(total)

  const advNum = Number(advance)
  const validAdvance = advanceOptions.includes(advNum)

  const submit = e => {
    e.preventDefault()
    setTried(true)
    setMsg(null)
    if (!validAdvance) return
    if (user) pay()
    else {
      // Save draft only when sign-in is required
      sessionStorage.setItem('draft-' + id, JSON.stringify(v))
      sessionStorage.setItem('adv-' + id, advance)
      setAsk(true)
    }
  }

  const pay = async () => {
    setBusy(true)
    try {
      const order = await api('/bookings', 'POST', { service: id, data, advance: advNum })

      // If backend skipped Razorpay (no keys configured), treat as Pending booking
      if (!order.orderId || !order.key) {
        sessionStorage.removeItem('draft-' + id)
        sessionStorage.removeItem('adv-' + id)
        setDone({
          ref: order.ref,
          status: order.status || 'Pending',
        })
        setBusy(false)
        return
      }

      await loadCheckout()
      const checkout = new window.Razorpay({
        key: order.key,
        order_id: order.orderId,
        amount: order.amount,
        currency: 'INR',
        name: 'Elite Pet Care India',
        description: s.name + (advNum === total ? ' full payment' : ' advance'),
        prefill: { name: data.parent, email: data.email, contact: data.mobile },
        theme: { color: '#8B001B' },
        modal: {
          ondismiss: () => {
            setBusy(false)
            setMsg('Payment cancelled. Your booking is not confirmed.')
          },
        },
        handler: async (r) => {
          try {
            const b = await api('/bookings/verify', 'POST', {
              orderId: r.razorpay_order_id,
              paymentId: r.razorpay_payment_id,
              signature: r.razorpay_signature,
            })
            sessionStorage.removeItem('draft-' + id)
            sessionStorage.removeItem('adv-' + id)
            setDone(b)
          } catch (x) {
            setMsg(x.message + ' If money was taken, contact us with reference ' + order.ref + '.')
          }
          setBusy(false)
        },
      })
      checkout.on('payment.failed', () =>
        setMsg('Payment failed. Your booking is not confirmed.')
      )
      checkout.open()
    } catch (x) {
      setMsg(x.message)
      setBusy(false)
    }
  }

  useEffect(() => {
    if (user && ask) {
      try {
        const draft = JSON.parse(sessionStorage.getItem('draft-' + id))
        if (draft) setV(draft)
        const a = sessionStorage.getItem('adv-' + id)
        if (a) setAdvance(a)
      } catch {}
      setAsk(false)
      pay()
    }
  }, [user])

  if (done) return (
    <div id="book" role="status" className="mx-auto max-w-3xl rounded-3xl border border-gold bg-white p-6 text-center">
      <h2 className="text-3xl">
        {done.status === 'Confirmed' ? 'Booking confirmed!' : 'Booking request received!'}
      </h2>
      <p className="mt-2">
        Reference {done.ref}. {done.status === 'Confirmed'
          ? 'We look forward to seeing you.'
          : 'Our team will contact you to confirm your slot and payment.'}
      </p>
    </div>
  )

  return (
    <form id="book" onSubmit={submit} className="relative mx-auto mt-4 grid max-w-3xl gap-x-5 gap-y-2 rounded-3xl border border-gold/60 bg-[#FFF8ED] px-4 pb-4 pt-8 text-base shadow-lg sm:grid-cols-2">
      <h2 className="absolute -top-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-maroon px-6 py-2 text-xl !text-white">
        <PawPrint size={20} />Book Appointment
      </h2>

      {id === 'training' && (
        <p className="sm:col-span-2">Monday to Friday, 7:00 to 9:00 AM (a window, not a guaranteed appointment).</p>
      )}

      {fields.map(f => {
        const Icon = icons[f.n] || PawPrint
        const p = { required: f.req, className: input, value: data[f.n] || '', onChange: e => setV({ ...v, [f.n]: e.target.value }) }
        const list = options[f.n] || (f.t.includes(',') && f.t.split(','))
        if (f.n === 'time' && id === 'training') return null
        return (
          <label key={f.n} className={'font-bold ' + (f.n === 'requirements' ? 'sm:col-span-2' : '')}>
            <span className="flex items-center gap-2">
              <Icon size={16} className="text-maroon" />
              {f.label}
              {f.req && <b className="text-red-600">*</b>}
            </span>
            <span className="block font-normal">
              {f.n === 'time' ? (
                <select {...p}>
                  <option value="">{!data.date ? 'Choose a date first' : !slots ? 'Loading…' : slots.length ? 'Choose a time slot' : 'No slots on this date'}</option>
                  {slots?.map(x => <option key={x.time}>{x.time}</option>)}
                </select>
              ) : list ? (
                <select {...p}>
                  <option value="">Select</option>
                  {list.map(o => <option key={o}>{o}</option>)}
                </select>
              ) : f.t === 'area' ? (
                <textarea rows={2} placeholder={holders[f.n]} {...p} />
              ) : (
                <input
                  type={f.t}
                  placeholder={holders[f.n]}
                  min={f.t === 'date' ? (f.n === 'endDate' && data.date || today) : undefined}
                  pattern={f.t === 'tel' ? '(\\+91[ \\-]?)?[6-9][0-9]{9}' : undefined}
                  title={f.t === 'tel' ? '10-digit Indian mobile number' : undefined}
                  {...p}
                />
              )}
            </span>
          </label>
        )
      })}

      <fieldset className="mt-2 grid items-center gap-2 rounded-2xl bg-gold/15 p-3 sm:col-span-2 sm:grid-cols-2">
        <div>
          <p className="flex items-center gap-2 font-bold text-maroon">
            <Star size={16} />Payment Option
          </p>
          {total != null && <p>Service price: <b className="text-maroon">₹{total.toLocaleString('en-IN')}</b></p>}
        </div>
        <label className="font-bold">
          Select Payment Amount
          <select
            className={input + ' font-normal'}
            value={advance}
            onChange={e => setAdvance(e.target.value)}
            required
          >
            {advanceOptions.map(amt => (
              <option key={amt} value={amt}>
                {amt === total
                  ? `Full Payment — ₹${amt.toLocaleString('en-IN')}`
                  : `Advance — ₹${amt.toLocaleString('en-IN')}`}
              </option>
            ))}
          </select>
        </label>
        {total != null && advNum < total && (
          <p className="sm:col-span-2">
            Balance payable at service: <b className="text-maroon">₹{(total - advNum).toLocaleString('en-IN')}</b>
          </p>
        )}
        {total != null && advNum === total && (
          <p className="sm:col-span-2 text-green-700 font-bold">
            Full payment selected — no balance due at service.
          </p>
        )}
      </fieldset>

      {msg && <p role="alert" className="text-red-700 sm:col-span-2">{msg}</p>}

      <div className="flex flex-col items-center gap-2 sm:col-span-2">
        <button className="btn !py-2" disabled={busy}>
          <PawPrint size={18} />
          {busy ? 'Please wait...' : 'Confirm Booking'}
        </button>
        {ask && !user && (
          <div role="dialog" aria-modal="true" aria-label="Sign in" className="fixed inset-0 z-[60] grid place-items-center bg-black/50 p-4">
            <div className="card flex w-full max-w-sm flex-col items-center gap-3 !bg-ivory text-center">
              <h3 className="text-2xl">Sign in to continue</h3>
              <p>Your details are saved.</p>
              <GoogleButton />
              <Link to="/login" className="underline" onClick={() => sessionStorage.setItem('returnTo', '/book?service=' + id)}>
                Sign in with email
              </Link>
              <button type="button" className="underline" onClick={() => setAsk(false)}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    </form>
  )
}