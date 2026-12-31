import {useEffect} from 'react'
import './reveal.css'

const targets='#services, .promise, .party>div:first-child, #packages, .page>section:nth-of-type(n+5)'

export default function Reveal({children}){
 useEffect(()=>{
  if(!('IntersectionObserver' in window))return
  const items=document.querySelectorAll(targets)
  // show a section a little after it enters the screen
  const show=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting)e.target.dataset.reveal='in'}),{rootMargin:'0px 0px -60px 0px'})
  // reset it only once it has fully left the screen
  const reset=new IntersectionObserver(list=>list.forEach(e=>{if(!e.isIntersecting)e.target.dataset.reveal='out'}))
  items.forEach(el=>{show.observe(el);reset.observe(el)})
  return()=>{show.disconnect();reset.disconnect()}
 },[])
 return children
}