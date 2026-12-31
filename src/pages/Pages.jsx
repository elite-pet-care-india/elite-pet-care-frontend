import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  Play,
  PawPrint,
  Scissors,
  House,
  Cake,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Star,
  Smile,
} from 'lucide-react'
import { services } from '../data/services'
import BookingForm from '../components/BookingForm'
import GallerySection from '../components/GallerySection'
import hero from '../assets/hero.webp'

const img = import.meta.glob('../assets/*.webp', { eager: true, import: 'default' })
const pic = (k) => img[`../assets/${k}.webp`]
const icons = {
  grooming: Scissors,
  boarding: House,
  birthday: Cake,
  training: GraduationCap,
  playtime: PawPrint,
}

export const Cards = ({ book }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
    {Object.entries(services).map(([k, s]) => {
      const I = icons[k]
      return (
        <div key={k} className="flex flex-col gap-3">
          <Link
            to={'/' + k}
            className="tile flex-1 overflow-hidden rounded-2xl border-4 border-gold/50 bg-ivory shadow-lg transition hover:-translate-y-1"
          >
            <img src={pic(k)} alt={s.name} className="aspect-[2/1.1] w-full object-cover" />
            <span className="flex items-center gap-2 p-2 font-semibold">
              <span className="rounded-full bg-maroon p-2 text-white">
                <I size={20} />
              </span>
              <span className="flex-1 leading-tight">{s.name}</span>
              <ArrowRight className="shrink-0 rounded-full bg-gold p-1 text-white" />
            </span>
          </Link>
          {book && (
            <Link to={'/book?service=' + k} className="btn" aria-label={'Book Now: ' + s.name}>
              Book Now
            </Link>
          )}
        </div>
      )
    })}
  </div>
)

const Faq = ({ items }) => (
  <div className="space-y-2">
    {items.map(([q, a]) => (
      <details key={q} className="card">
        <summary className="cursor-pointer font-semibold">{q}</summary>
        <p className="pt-2">{a}</p>
      </details>
    ))}
  </div>
)

const List = ({ items }) => (
  <ul className="grid list-disc gap-1 pl-5 sm:grid-cols-2">
    {items.map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
)

export function Home() {
  return (
    <>
      <section className="relative mx-auto grid max-w-7xl items-center overflow-hidden lg:grid-cols-[45%_55%]">
        <div className="stagger p-6 lg:pl-12">
          {[['top-2 right-8', 0], ['bottom-3 left-2', 2]].map(([c, d]) => (
            <PawPrint
              key={c}
              aria-hidden="true"
              className={'paw absolute text-gold/50 ' + c}
              style={{ animationDelay: d + 's' }}
              size={36}
            />
          ))}
          <p className="text-gold">WELCOME TO ELITE PET CARE INDIA</p>
          <h1 className="my-3 text-4xl leading-tight sm:text-5xl lg:text-[2.6rem] xl:text-[2.75rem]">
            Exceptional Care for Your Beloved <em className="text-gold">Companions</em>
          </h1>
          <p className="max-w-xl text-xl">
            Professional Grooming, Luxury Boarding, Birthday Celebrations and Expert Dog Training.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href="#services" className="btn">
              Explore Our Services <ArrowRight size={18} />
            </a>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-maroon/50 px-5 py-2"
            >
              <Play className="text-maroon" /> Watch Our Story
            </Link>
          </div>
        </div>
        <img
          src={hero}
          alt="Golden retriever and grey-and-white cat wearing maroon bandanas"
          className="hero w-full"
        />
      </section>
      <section id="services" className="mx-auto max-w-7xl px-4 py-4">
        <Cards />
      </section>
      <section className="pt-6 text-center">
        <h2 className="text-3xl">Why Choose Elite Pet Care India?</h2>
        <div className="mx-auto mt-4 grid max-w-5xl grid-cols-2 gap-4 px-4 md:grid-cols-4">
          {[
            [HeartHandshake, 'Dedicated Pet Care'],
            [ShieldCheck, 'Safe & Hygienic Environment'],
            [Star, 'Professional Team'],
            [Smile, 'Happy Pets, Happy Parents'],
          ].map(([I, t]) => (
            <p key={t} className="flex items-center justify-center gap-3">
              <I size={44} className="shrink-0 text-gold" />
              {t}
            </p>
          ))}
        </div>
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="mt-4 block h-20 w-full"
          aria-hidden="true"
        >
          <path
            d="M-10 10C300 10 350 85 720 75S1200 10 1450 5V100H-10Z"
            fill="#880a1d"
            stroke="#d69a27"
            strokeWidth="7"
          />
        </svg>
      </section>
    </>
  )
}

export function Service({ id }) {
  const s = services[id]
  const [q] = useSearchParams()
  const [pkg, setPkg] = useState(q.get('package') || '')

  return (
    <div className="wrap space-y-8" key={id}>
      <section className="grid items-center gap-6 md:grid-cols-2">
        <div>
          <h1 className="text-4xl">{s.title}</h1>
          <p className="my-4">{s.intro}</p>
          <a className="btn" href="#book">
            Book {s.name}
          </a>
        </div>
        <img src={pic(id)} alt={s.name} className="w-full rounded-2xl border-4 border-gold/50" />
      </section>
      {s.packages && (
        <div className="grid gap-4 md:grid-cols-3">
          {s.packages.map(([n, p, m, i]) => (
            <article key={n} className="card flex flex-col gap-3">
              <h2 className="text-2xl">{n}</h2>
              <p className="text-3xl text-gold">₹{p.toLocaleString('en-IN')}</p>
              <p>{m}</p>
              <ul className="flex-1 list-disc pl-5">
                {i.split('|').map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <button
                className="btn"
                onClick={() => {
                  setPkg(n)
                  document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Choose {n}
              </button>
            </article>
          ))}
        </div>
      )}
      {s.groups && (
        <div className="grid gap-4 md:grid-cols-3">
          {s.groups.map(([n, i]) => (
            <article key={n} className="card">
              <h2 className="text-2xl">{n}</h2>
              <ul className="list-disc pl-5">
                {i.split('|').map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
      {s.includes && (
        <section>
          <h2 className="text-3xl">What’s included</h2>
          <List items={s.includes} />
        </section>
      )}
      <section>
        <h2 className="text-3xl">Why choose us</h2>
        <List items={s.why} />
      </section>
      <BookingForm key={id + pkg} id={id} s={s} pkg={pkg} />
      <section>
        <h2 className="mb-3 text-3xl">Frequently asked questions</h2>
        <Faq items={s.faqs} />
      </section>
      <section className="card text-center">
        <h2 className="mb-3 text-3xl">{s.cta}</h2>
        <a className="btn" href="#book">
          {s.submit}
        </a>
      </section>
    </div>
  )
}

export const Simple = ({ page }) => (
  <div className="wrap space-y-6">
    <h1 className="text-4xl">
      {{
        about: 'About Us',
        gallery: 'Gallery',
        faq: 'FAQ',
        book: 'Book Appointment',
      }[page]}
    </h1>

    {page === 'about' && (
      <>
        <p>
          Elite Pet Care India is an international pet groomer offering grooming, boarding, birthday
          celebrations, dog training and playtime. Where every paw is treated like family.
        </p>
        <Cards />
      </>
    )}

    {page === 'book' && (
      <>
        <p>Choose a service.</p>
        <Cards />
      </>
    )}

    {page === 'gallery' && <GallerySection limit={null} showButton={false} />}

    {page === 'faq' &&
      [
        ['Grooming & Boarding', 'grooming'],
        ['Birthday', 'birthday'],
        ['Training', 'training'],
        ['Playtime', 'playtime'],
      ].map(([n, k]) => (
        <section key={k}>
          <h2 className="mb-2 text-2xl">{n}</h2>
          <Faq items={services[k].faqs} />
        </section>
      ))}
  </div>
)