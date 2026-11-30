'use client'

import Image from 'next/image'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react'
import { CARTON_DEFAULT_ANGLE, DEFAULT_GLOBE_ANGLE, ETHIOPIA, globePaths, normalizeAngle, projectGlobe, shouldAnimateVisual } from '@/lib/spatial-visuals'
import { isApprovedMedia, mediaAssets } from '@/lib/media'

function useRotation(initial: number, speed: number) {
  const ref=useRef<HTMLDivElement>(null)
  const [angle,setAngle]=useState(initial)
  const [paused,setPaused]=useState(false)
  const [visible,setVisible]=useState(false)
  const [tabVisible,setTabVisible]=useState(false)
  const [reduced,setReduced]=useState(true)
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)')
    const preference=()=>setReduced(media.matches)
    const visibility=()=>setTabVisible(!document.hidden)
    preference();visibility()
    media.addEventListener('change',preference)
    document.addEventListener('visibilitychange',visibility)
    const observer=typeof IntersectionObserver==='undefined'?undefined:new IntersectionObserver(([entry])=>setVisible(Boolean(entry?.isIntersecting)),{threshold:.15})
    if(ref.current)observer?.observe(ref.current)
    return ()=>{media.removeEventListener('change',preference);document.removeEventListener('visibilitychange',visibility);observer?.disconnect()}
  },[])
  const playing=shouldAnimateVisual(visible,tabVisible,reduced,paused)
  useEffect(()=>{
    if(!playing)return
    let frame=0,last=0
    const tick=(now:number)=>{
      if(!last)last=now
      if(now-last>=60){const elapsed=Math.min((now-last)/1000,.15);last=now;setAngle(a=>normalizeAngle(a+speed*elapsed))}
      frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(frame)
  },[playing,speed])
  const change=(value:number)=>{setPaused(true);setAngle(normalizeAngle(value))}
  return {ref,angle,paused,reduced,playing,change,toggle:()=>setPaused(v=>!v),reset:()=>change(initial)}
}

function RotationControls({ rotation, label }: { rotation:ReturnType<typeof useRotation>; label:string }) {
  const {angle,paused,reduced,change,toggle,reset}=rotation
  const id=useId()
  return <div className="spatial-controls">
    <div className="spatial-control-buttons">
      <button type="button" onClick={()=>change(angle-30)} aria-label={`Rotate ${label} left`}><ChevronLeft aria-hidden="true" /></button>
      {!reduced && <button type="button" className="spatial-play" onClick={toggle}>{paused?<Play aria-hidden="true"/>:<Pause aria-hidden="true"/>}{paused?'Resume':'Pause'}</button>}
      <button type="button" onClick={()=>change(angle+30)} aria-label={`Rotate ${label} right`}><ChevronRight aria-hidden="true" /></button>
      <button type="button" onClick={reset} aria-label={`Reset ${label} view`}><RotateCcw aria-hidden="true" /></button>
    </div>
    <div className="spatial-range"><label htmlFor={id}>Rotate {label}</label><input id={id} type="range" min={0} max={359} step={1} value={Math.floor(angle)} onChange={e=>change(Number(e.target.value))}/><span aria-hidden="true">{Math.floor(angle)}°</span></div>
  </div>
}

export function ExportGlobe() {
  const rotation=useRotation(DEFAULT_GLOBE_ANGLE,8)
  const id=useId()
  const {landPath,gridPath}=useMemo(()=>globePaths(rotation.angle),[rotation.angle])
  const marker=projectGlobe(ETHIOPIA.lon,ETHIOPIA.lat,rotation.angle)
  return <div ref={rotation.ref} className="spatial-panel export-globe">
    <div className="spatial-kicker"><span/>PRODUCT ORIGIN · ETHIOPIA</div>
    <svg viewBox="0 0 360 360" className="export-globe-svg" role="img" aria-label="Rotatable schematic globe with Ethiopia marked as product origin; no trade routes shown">
      <defs><radialGradient id={`${id}-ocean`} cx="35%" cy="30%" r="73%"><stop offset="0%" stopColor="#fffdf5"/><stop offset="70%" stopColor="#e2e8d8"/><stop offset="100%" stopColor="#b9c6a9"/></radialGradient><clipPath id={`${id}-clip`}><circle cx="180" cy="180" r="142"/></clipPath></defs>
      <ellipse cx="180" cy="333" rx="112" ry="13" fill="#324a2420"/>
      <circle cx="180" cy="180" r="156" fill="none" stroke="#a4b195" strokeDasharray="2 8"/>
      <circle cx="180" cy="180" r="142" fill={`url(#${id}-ocean)`} stroke="#9aac8d"/>
      <g clipPath={`url(#${id}-clip)`}>
        <path d={gridPath} fill="none" stroke="#a7b49a" strokeWidth=".7" opacity=".7"/>
        <path d={landPath} fill="none" stroke="#537247" strokeWidth="3.8" strokeLinecap="round"/>
        {marker.visible && <g><circle cx={marker.x} cy={marker.y} r="11" fill="#bf4e2530" stroke="#bf4e25"/><circle cx={marker.x} cy={marker.y} r="5" fill="#bf4e25" stroke="white" strokeWidth="1.5"/></g>}
      </g>
      {marker.visible && <g><path d={`M${marker.x} ${marker.y}l20 -21h35`} fill="none" stroke="#bf4e25" strokeWidth="1.2"/><text x={Math.min(marker.x+22,273)} y={marker.y-25} fontSize="10" fontWeight="800" fill="#653a23">ETHIOPIA</text></g>}
    </svg>
    <RotationControls rotation={rotation} label="globe"/>
    <p className="spatial-disclaimer">Illustrative globe · approximate geography. Destinations and shipping routes are confirmed directly.</p>
  </div>
}

export function PackagingViewer() {
  const rotation=useRotation(CARTON_DEFAULT_ANGLE,13)
  const logo=mediaAssets.branding
  const [logoFailed,setLogoFailed]=useState(false)
  return <div ref={rotation.ref} className="spatial-panel carton-viewer">
    <div className="spatial-kicker"><span/>PACKAGING · CONCEPT VIEW</div>
    <div className="carton-stage" role="img" aria-label="Rotating illustrative brown corrugated export carton with MEBAA branding, not an approved packaging specification">
      <div className="carton-ground" aria-hidden="true"/>
      <div className="carton-model" style={{transform:`rotateX(-18deg) rotateY(${rotation.angle}deg)`}} aria-hidden="true">
        <div className="carton-face carton-front"><div className="carton-brand">{isApprovedMedia(logo)&&!logoFailed?<Image src={logo.src} alt="" width={logo.width} height={logo.height} sizes="180px" onError={()=>setLogoFailed(true)}/>:<strong>MEBAA</strong>}</div><small>ETHIOPIAN FOODS &amp; SPICES</small><span className="carton-band">MADE IN ETHIOPIA</span></div>
        <div className="carton-face carton-back"><strong>MEBAA</strong><small>PROCESSED FOODS &amp; SPICES</small><span className="carton-band">ILLUSTRATIVE PACKAGING</span></div>
        <div className="carton-face carton-left"><b>MEBAA</b><span>↑ ↑</span><small>THIS SIDE UP</small></div>
        <div className="carton-face carton-right"><b>MEBAA</b><span>↑ ↑</span><small>HANDLE WITH CARE</small></div>
        <div className="carton-face carton-top"><i/><b>MEBAA</b></div>
        <div className="carton-face carton-bottom"><i/></div>
      </div>
    </div>
    <RotationControls rotation={rotation} label="carton"/>
    <p className="spatial-disclaimer">3D design concept only. Material, dimensions, labeling and final artwork are confirmed per order.</p>
  </div>
}
