import { useState } from 'react'
import { CheckCircle2, Play, X, PawPrint } from 'lucide-react'
import { api } from '../services/api'
import trainingImg from '../assets/training.webp'
import trustImg from '../assets/trust.webp'

const fomoPoints = [
  'Comfortable Sleeping Area',
  'Timely Nutritious Meals',
  'Exercise, unlimited Playtime and walks as required',
  'Cleanliness & Hygiene',
  'Temperature-controlled environment',
]

const lines = [
  'Every pet deserves to feel safe, seen and loved.',
  'We give dogs and cats time to get comfortable.',
  'Our caregivers approach each pet with patience and gentle hands.',
  'We respect their boundaries, routines and individual personalities.',
  'Because caring for your pet starts with earning their trust.',
]

const input =
  'mt-1 w-full rounded-xl border border-gold/50 bg-white px-3 py-2 text-sm transition hover:border-gold'

export default function TrustSection() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pet: '',
    service: 'Grooming',
    message: '',
  })
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    if (!/^(\+91[ -]?)?[6-9]\d{9}$/.test(form.mobile)) {
      setErr('Enter a valid 10-digit mobile number.')
      return
    }
    setBusy(true)
    try {
      await api('/enquiries', 'POST', form)
      setDone(true)
      setTimeout(() => {
        setOpen(false)
        setDone(false)
        setForm({ name: '', mobile: '', pet: '', service: 'Grooming', message: '' })
      }, 2000)
    } catch (x) {
      setErr(x.message || 'Could not send enquiry. Please try again.')
    }
    setBusy(false)
  }

  return (
    <section aria-labelledby="trust-title" className="space-y-16 py-8">
      {/* 1. FOMO / Why Choose Section */}
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
        {/* Left: Image / Video preview with play button */}
        <div className="relative overflow-hidden rounded-2xl border border-gold/60 shadow-md">
          <img
            src={trainingImg}
            loading="lazy"
            alt="Happy pets at Elite Pet Care India"
            className="aspect-[4/3] w-full object-cover"
          />
          <button
            type="button"
            aria-label="Play video"
            className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-maroon/90 text-white shadow-lg transition hover:scale-105"
          >
            <Play size={24} fill="currentColor" className="ml-1" />
          </button>
        </div>

        {/* Right: Content */}
        <div className="text-left">
          <p className="text-xl italic text-gold">Still Scrolling?</p>
          <h2 className="mt-1 text-3xl font-bold text-maroon sm:text-4xl">
            Are you ready to give your pet FOMO?
          </h2>
          <p className="mt-2 text-base text-gray-600">
            Over 10000+ pets already love us, and here’s why
          </p>

          <ul className="mt-5 space-y-3">
            {fomoPoints.map((point) => (
              <li key={point} className="flex items-center gap-3 text-base text-gray-800">
                <CheckCircle2 size={20} className="shrink-0 text-maroon" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-6 inline-block rounded-xl bg-maroon px-6 py-2.5 font-semibold text-white shadow transition hover:opacity-90"
          >
            Enquiry Now
          </button>
        </div>
      </div>

      {/* Enquiry Modal */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enquiry Form"
          className="fixed inset-0 z-[60] grid place-items-center bg-black/50 p-4"
        >
          <div className="relative w-full max-w-md rounded-3xl border border-gold bg-[#FFF8ED] p-6 shadow-xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-1 text-maroon hover:bg-gold/20"
            >
              <X size={20} />
            </button>

            <div className="text-center">
              <PawPrint size={32} className="mx-auto text-gold" />
              <h3 className="mt-2 text-2xl font-bold text-maroon">Enquiry Form</h3>
              <p className="mt-1 text-sm text-gray-600">
                Fill in your details and our team will contact you shortly.
              </p>
            </div>

            {done ? (
              <div className="mt-6 rounded-xl bg-green-50 p-4 text-center text-green-800">
                <p className="font-bold">Thank you!</p>
                <p className="mt-1 text-sm">Your enquiry has been sent. We will contact you soon.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-4 space-y-3">
                <label className="block text-sm font-bold text-maroon">
                  Full Name *
                  <input
                    required
                    type="text"
                    className={input}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </label>

                <label className="block text-sm font-bold text-maroon">
                  Mobile Number *
                  <input
                    required
                    type="tel"
                    className={input}
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  />
                </label>

                <label className="block text-sm font-bold text-maroon">
                  Pet's Name / Breed
                  <input
                    type="text"
                    className={input}
                    value={form.pet}
                    onChange={(e) => setForm({ ...form, pet: e.target.value })}
                  />
                </label>

                <label className="block text-sm font-bold text-maroon">
                  Service Interested In
                  <select
                    className={input}
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    <option>Grooming</option>
                    <option>Boarding</option>
                    <option>Birthday Celebration</option>
                    <option>Dog Training</option>
                    <option>Playtime</option>
                  </select>
                </label>

                <label className="block text-sm font-bold text-maroon">
                  Message / Requirements
                  <textarea
                    rows={2}
                    className={input}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </label>

                {err && <p role="alert" className="text-sm text-red-700">{err}</p>}

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded-xl bg-maroon py-2.5 font-bold text-white transition hover:opacity-90 disabled:opacity-60"
                >
                  {busy ? 'Sending...' : 'Submit Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

     
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:grid-cols-2 lg:gap-14">
        <img
          src={trustImg}
          loading="lazy"
          alt="Professional pet groomer holding a groomed dog"
          className="aspect-[4/3] w-full rounded-3xl border border-gold bg-[#FFF8ED] object-contain object-top lg:order-2"
        />
        <div className="text-center lg:order-1 lg:text-left">
          <h2 id="trust-title" className="text-4xl">
            A Bond Built on Trust
          </h2>
          <div className="mx-auto my-4 w-20 border-t-2 border-gold lg:mx-0" />
          <div className="space-y-3 text-xl">
            {lines.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}