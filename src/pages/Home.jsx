import { Link } from 'react-router-dom'
import { ArrowRight, Play, PawPrint, HeartHandshake, ShieldCheck, Star, Smile, Calendar } from 'lucide-react'
import { services } from '../data/services'
import { Cards } from './Pages'
import hero from '../assets/hero.webp'
import './home.css'
import TrustSection from '../components/TrustSection'
import BookCare from '../components/BookCare'
import GallerySection from '../components/GallerySection'

const birthday = { name: 'Bruno', date: 'January 13, 2027' }

import photo from '../assets/pomeranian.webp'
import cake from '../assets/party-cake.webp'
import cake0 from '../assets/cake-0.webp'
import cake1 from '../assets/cake-1.webp'
import cake2 from '../assets/cake-2.webp'
const cakes = [cake0, cake1, cake2]

export default function Home() {
  return (
   <div className="space-y-16 pb-16 sm:space-y-24">
      {/* Hero Section */}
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

      {/* Services Cards */}
     <section id="services" className="mx-auto mt-16 max-w-7xl px-4 sm:mt-24">
        <Cards />
      </section>

      {/* Promise Section */}
     <section className="promise relative mx-auto max-w-6xl px-4 text-center">
        {[['left-2 top-20', 0], ['left-20 top-40', 1], ['right-2 top-20', 2], ['right-20 top-40', 3]].map(
          ([c, d]) => (
            <PawPrint
              key={c}
              aria-hidden="true"
              className={'paw absolute hidden text-gold/60 lg:block ' + c}
              style={{ animationDelay: d + 's' }}
              size={44}
            />
          )
        )}
        <PawPrint aria-hidden="true" className="mx-auto text-gold" />
        <h2 className="rule text-3xl sm:text-4xl">The Elite Pet Care Promise</h2>
        <p className="mt-2 text-xl font-semibold italic text-maroon sm:text-2xl">
          For the pets you love like family, we care like family too.
        </p>
        <p className="mx-auto mt-3 max-w-3xl leading-relaxed">
          At Elite Pet Care India, we love dogs, cats and every furry companion that walks through our
          doors. From a gentle grooming session to a comfortable boarding stay or a birthday filled
          with joy, we make time for the little things that help your pet feel safe, relaxed and
          loved.
        </p>
      </section>

      {/* Birthday Party Section */}
 <section className="party relative mt-24 overflow-hidden sm:mt-36" aria-labelledby="party-title">
        <div className="relative">
          {[[24, 10], [31, 45], [68, 14], [72, 52], [18, 70], [83, 8]].map(([x, y], i) => (
            <Star
              key={x}
              aria-hidden="true"
              fill="currentColor"
              className="twinkle absolute text-gold"
              size={14}
              style={{ left: x + '%', top: y + '%', animationDelay: i * 0.5 + 's' }}
            />
          ))}
          {['b1', 'b2', 'b3', 'b4', 'b5', 'b6'].map((b) => (
            <span key={b} aria-hidden="true" className={'balloon ' + b} />
          ))}
          <div className="relative mx-auto grid max-w-7xl items-end lg:grid-cols-[1fr_1.2fr_1fr]">
            <img
              src={photo}
              alt="Fluffy orange Pomeranian in a party hat and maroon bow tie"
              className="blend mx-auto w-full max-w-sm lg:max-w-none"
            />
            <div className="px-4 py-8 text-center">
              <PawPrint aria-hidden="true" className="mx-auto text-gold" size={36} />
              <h2 id="party-title" className="text-4xl leading-tight sm:text-5xl">
                {birthday.name}’s
                <br />
                Birthday Celebration
              </h2>
              <p className="mt-3 flex items-center justify-center gap-3 text-3xl font-bold text-maroon">
                <Calendar aria-hidden="true" />
                {birthday.date}
              </p>
              <p className="mx-auto my-4 max-w-md text-xl">
                We’re ready to celebrate {birthday.name}’s special day with a pawsome party!
              </p>
              <a href="#packages" className="btn">
                Explore Birthday Packages <ArrowRight size={18} />
              </a>
            </div>
            <img
              src={cake}
              alt="Birthday cake with candles and wrapped gifts"
              className="blend mx-auto w-full max-w-sm lg:max-w-none"
            />
          </div>
        </div>
        <div
          id="packages"
          className="relative mx-auto grid max-w-7xl scroll-mt-6 gap-4 px-4 py-5 lg:grid-cols-3"
        >
          {services.birthday.packages.map(([name, price, info], i) => (
            <article
              key={name}
              className="pack flex items-center gap-3 rounded-2xl border-2 border-gold/60 bg-ivory p-4"
            >
              <img src={cakes[i]} alt="" className="blend w-24 shrink-0" />
              <div className="flex-1 text-center">
                <h3 className="text-xl">{name}</h3>
                <p className="my-2 text-base">
                  <b className="text-maroon">₹{price.toLocaleString('en-IN')}</b> •{' '}
                  {info.replace(' · max ', ' • Up to ')}
                </p>
                <Link
                  className="btn !py-2"
                  to={'/birthday?package=' + encodeURIComponent(name)}
                  onClick={() => setTimeout(() => document.getElementById('book')?.scrollIntoView(), 100)}
                >
                  Book Package <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BookCare />

      <GallerySection limit={8} />

      <TrustSection />

      {/* Why Choose */}
      <section className="text-center">
        <h2 className="text-3xl">Why Choose Elite Pet Care India?</h2>
        <p className="mt-2 text-lg italic text-maroon/80">
          Because your pet deserves nothing but the best care, comfort, and love.
        </p>
        <div className="mx-auto mt-6 grid max-w-5xl grid-cols-2 gap-4 px-4 md:grid-cols-4">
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
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-5xl px-4 text-center">
        <div className="card">
          <h2 className="mb-4 text-3xl">Book your pet’s experience today!</h2>
          <Link to="/book" className="btn">
            Book Appointment
          </Link>
        </div>
      </section>

      {/* Bottom Wave */}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="block h-20 w-full"
        aria-hidden="true"
      >
        <path
          d="M-10 10C300 10 350 85 720 75S1200 10 1450 5V100H-10Z"
          fill="#880a1d"
          stroke="#d69a27"
          strokeWidth="7"
        />
      </svg>
    </div>
  )
}