'use client'
import { useEffect, useRef } from 'react'
import type { HeroRenderer } from '@/lib/hero-scene'

export function HeroScene({ playing, onReady, onFailure }: { playing:boolean; onReady:()=>void; onFailure:()=>void }) {
  const canvas=useRef<HTMLCanvasElement>(null)
  const renderer=useRef<HeroRenderer|null>(null)
  const playingRef=useRef(playing)
  useEffect(()=>{playingRef.current=playing;renderer.current?.setPlaying(playing)},[playing])
  useEffect(()=>{
    let cancelled=false
    const element=canvas.current
    if(!element)return
    const lost=(event:Event)=>{event.preventDefault();renderer.current?.dispose();renderer.current=null;onFailure()}
    element.addEventListener('webglcontextlost',lost)
    void import('@/lib/hero-scene').then(({createHeroRenderer})=>{
      if(cancelled)return
      try {
        renderer.current=createHeroRenderer(element)
        renderer.current.setPlaying(playingRef.current)
        onReady()
      } catch {onFailure()}
    }).catch(()=>{if(!cancelled)onFailure()})
    return ()=>{cancelled=true;element.removeEventListener('webglcontextlost',lost);renderer.current?.dispose();renderer.current=null}
  },[onReady,onFailure])
  return <canvas ref={canvas} className="hero-scene-canvas" aria-hidden="true" />
}
