import {Link} from 'react-router-dom'
import {PawPrint,ArrowRight} from 'lucide-react'
import {services} from '../data/services'
import grooming from '../assets/care-grooming.webp'
import boarding from '../assets/care-boarding.webp'
import birthday from '../assets/care-birthday.webp'
import './bookcare.css'

const myPrices = {
  grooming: 1500,
  boarding: 1500,
}

const cards=[['grooming','Grooming','Fresh looks, happy paws.',grooming],['boarding','Boarding','A cozy home away.',boarding],['birthday','Birthday Celebration','Celebrate their special day.',birthday]]

// birthday uses its packages; others use the database price, then the price typed above
const startingPrice=key=>{const s=services[key];return s.packages?Math.min(...s.packages.map(p=>p[1])):s.price??myPrices[key]}

export default function BookCare(){
 return <section aria-labelledby="care-title">
  <div className="relative mx-auto max-w-6xl px-4 text-center">
   {['left-4 top-4','right-4 top-10','left-1 bottom-8','right-1 bottom-20'].map(c=><PawPrint key={c} aria-hidden="true" size={40} className={'absolute hidden text-gold/30 lg:block '+c}/>)}
   <PawPrint aria-hidden="true" size={40} className="mx-auto text-gold"/>
   <h2 id="care-title" className="flex items-center justify-center gap-4 text-4xl before:hidden before:w-32 before:border-t-2 before:border-gold after:hidden after:w-32 after:border-t-2 after:border-gold sm:before:block sm:after:block">Book Your Pet’s Care</h2>
   <p className="mt-1 text-2xl italic text-maroon">Choose a service and schedule a visit.</p>
   <div className="mt-8 grid gap-10 md:grid-cols-3">
    {cards.map(([key,name,line,photo],i)=>{const price=startingPrice(key);return <article key={key} className="flex flex-col items-center">
     <div className="w-full max-w-72 rounded-full border-2 border-gold p-2">
      <div className="care-frame aspect-square overflow-hidden rounded-full"><img src={photo} alt={'White dog, '+name.toLowerCase()} className="care-zoom h-full w-full object-cover" style={{animationDelay:i*2+'s'}}/></div></div>
     <h3 className="mt-4 text-3xl">{name}</h3>
     <p>{line}</p>
     <p className="my-2 text-xl font-bold text-maroon">{price!=null?`Starting at ₹${price.toLocaleString('en-IN')}`:'Starting at ₹ — (price to be added)'}</p>
     <Link to={'/book?service='+key} className="btn" aria-label={'Book Now: '+name}>Book Now<ArrowRight size={18}/></Link></article>})}
   </div>
  </div>
 </section>
}