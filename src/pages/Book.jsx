import { useSearchParams } from 'react-router-dom'
import { services } from '../data/services'
import BookingForm from '../components/BookingForm'

export default function Book() {
  const [searchParams] = useSearchParams()
  const id = searchParams.get('service') || 'grooming'
  const s = services[id] || services.grooming

  return (
    <main className="wrap space-y-8 py-8">
      <div className="text-center">
        <h1 className="text-4xl text-maroon">{s.name}</h1>
        <p className="mt-2 text-lg">{s.intro}</p>
      </div>

      <BookingForm id={id} s={s} />
    </main>
  )
}