'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// One-shot entrance motion, never hides content before enhancement.
export function PageMotion() {
  const pathname=usePathname()
  useEffect(()=>{
    if(pathname.startsWith('/admin')||typeof IntersectionObserver==='undefined')return
    const media=window.matchMedia('(prefers-reduced-motion: reduce)')
    if(media.matches)return
    const elements=Array.from(document.querySelectorAll<HTMLElement>(
      '#main main > section:not(.hero-shell), #main main > .origin-hero, #main main > .about-opening'
    ))
    const animated=new Set<HTMLElement>()
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue
        const element=entry.target as HTMLElement
        // Do not animate content already above the initial viewport.
        if(!media.matches&&entry.boundingClientRect.top>=0&&!element.matches(':focus-within')){
          element.classList.add('mebaa-reveal')
          animated.add(element)
        }
        observer.unobserve(element)
      }
    },{threshold:.12})
    elements.forEach(element=>{
      if(element.getBoundingClientRect().top>window.innerHeight*.65)observer.observe(element)
    })
    const preference=()=>{if(media.matches){observer.disconnect();animated.forEach(el=>el.classList.remove('mebaa-reveal'))}}
    media.addEventListener('change',preference)
    return ()=>{observer.disconnect();media.removeEventListener('change',preference);animated.forEach(el=>el.classList.remove('mebaa-reveal'))}
  },[pathname])
  return null
}
