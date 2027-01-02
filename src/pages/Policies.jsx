import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ShieldCheck, FileText, RefreshCcw, Truck } from 'lucide-react'

const policies = {
  'privacy-policy': {
    title: 'Privacy Policy',
    icon: ShieldCheck,
    updated: 'Last updated: January 2027',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you book a service or submit an enquiry on Elite Pet Care India, we collect your name, mobile number, email address, pet details (name, breed, age, gender), and service preferences. We do not collect payment card details directly; all payments are processed securely via Razorpay.',
      },
      {
        heading: '2. How We Use Your Information',
        body: 'Your details are used strictly to confirm bookings, manage pet care schedules, send service updates, and respond to enquiries. We may also send occasional reminders about upcoming appointments.',
      },
      {
        heading: '3. Data Sharing',
        body: 'We never sell or rent your personal data. Information is shared only with trusted service partners (such as payment gateways like Razorpay or email/SMS providers) to operate our website and confirm your bookings.',
      },
      {
        heading: '4. Data Security',
        body: 'We take reasonable technical and organisational steps to protect your data. Your account session is protected with HTTP-only cookies. You may request deletion of your data at any time by contacting us.',
      },
      {
        heading: '5. Contact Us',
        body: 'For any privacy-related questions, please reach out to us using the contact details in the footer.',
      },
    ],
  },
  'terms-conditions': {
    title: 'Terms & Conditions',
    icon: FileText,
    updated: 'Last updated: January 2027',
    sections: [
      {
        heading: '1. Booking & Confirmation',
        body: 'All service bookings made through Elite Pet Care India are subject to slot availability. A booking is confirmed only after the advance payment is received and our team verifies the slot.',
      },
      {
        heading: '2. Pet Health & Vaccination',
        body: 'Pet parents must ensure their pets are healthy, free from contagious conditions, and up to date on vaccinations (especially for Boarding and Training). We reserve the right to decline or reschedule service for the safety of other pets.',
      },
      {
        heading: '3. Grooming & Care',
        body: 'We take utmost care with gentle handling. However, pets may experience minor stress during grooming or boarding. For senior pets or pets with medical conditions, please share special instructions in advance.',
      },
      {
        heading: '4. Timings & Late Pickup',
        body: 'Please arrive on time for your scheduled slot. Late arrivals may result in reduced service time or rescheduling. Boarding check-out times must be honoured as per the booking.',
      },
      {
        heading: '5. Liability',
        body: 'Elite Pet Care India is not liable for pre-existing health conditions, allergies, or reactions that are not disclosed at the time of booking.',
      },
    ],
  },
  'refund-policy': {
    title: 'Refund & Cancellation Policy',
    icon: RefreshCcw,
    updated: 'Last updated: January 2027',
    sections: [
      {
        heading: '1. Advance Payments',
        body: 'A minimum advance of ₹500 is required to confirm a booking. The advance is adjusted against the final service bill.',
      },
      {
        heading: '2. Cancellation by Customer',
        body: 'If you cancel at least 24 hours before the scheduled slot, your advance can be rescheduled to another available date or refunded (excluding payment gateway charges). Cancellations within 24 hours of the slot may not be eligible for a refund.',
      },
      {
        heading: '3. Cancellation by Us',
        body: 'If Elite Pet Care India is unable to provide the service due to unforeseen circumstances, we will offer a full refund of the advance or reschedule your booking at no extra cost.',
      },
      {
        heading: '4. No-Show Policy',
        body: 'If the pet parent does not arrive within 15 minutes of the scheduled slot without prior notice, the booking may be treated as a no-show and the advance may be forfeited.',
      },
      {
        heading: '5. Refund Timelines',
        body: 'Approved refunds are processed to the original payment method within 5–7 business days.',
      },
    ],
  },
  'service-policy': {
    title: 'Service & Delivery Policy',
    icon: Truck,
    updated: 'Last updated: January 2027',
    sections: [
      {
        heading: '1. Nature of Services',
        body: 'Elite Pet Care India provides in-person pet services including grooming, boarding, birthday celebrations, dog training, and playtime sessions at our facility.',
      },
      {
        heading: '2. Service Availability',
        body: 'Slots are limited per day to ensure individual attention. Bookings are available on a first-come, first-served basis through our online booking form.',
      },
      {
        heading: '3. Service Confirmation',
        body: 'Once your booking and advance payment are received, our team will contact you to confirm the exact slot and any special requirements.',
      },
      {
        heading: '4. Rescheduling',
        body: 'Rescheduling is allowed subject to slot availability and must be requested at least 24 hours in advance.',
      },
      {
        heading: '5. Feedback & Support',
        body: 'For any service-related issues, please contact us immediately so we can resolve them.',
      },
    ],
  },
}

export default function Policies() {
  const { slug } = useParams()
  const policy = policies[slug] || policies['privacy-policy']
  const Icon = policy.icon

  return (
    <div className="wrap max-w-4xl space-y-8 py-10">
      {/* Header */}
      <div className="text-center">
        <Icon size={40} className="mx-auto text-gold" />
        <h1 className="mt-3 text-4xl sm:text-5xl">{policy.title}</h1>
        <p className="mt-2 text-sm italic text-maroon">{policy.updated}</p>
      </div>

      {/* Content */}
      <div className="card space-y-6 !bg-[#FFF8ED]">
        {policy.sections.map((sec, i) => (
          <div key={i}>
            <h2 className="text-2xl text-maroon">{sec.heading}</h2>
            <p className="mt-2 text-base leading-relaxed text-stone-700">{sec.body}</p>
          </div>
        ))}
      </div>

      {/* Quick links to other policies */}
      <div className="grid gap-3 sm:grid-cols-2">
        {Object.entries(policies).map(([key, p]) => (
          <Link
            key={key}
            to={`/policies/${key}`}
            className={`rounded-xl border p-4 text-center font-semibold transition ${
              key === slug
                ? 'border-maroon bg-maroon text-white'
                : 'border-gold/60 bg-white text-maroon hover:bg-gold/10'
            }`}
          >
            {p.title}
          </Link>
        ))}
      </div>

      {/* Back to Home */}
      <div className="text-center pt-2">
        <Link to="/" className="btn inline-flex items-center gap-2">
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>
    </div>
  )
}