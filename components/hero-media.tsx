'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { HeroScene } from '@/components/hero-scene'
import { isApprovedMedia, mediaForFailureLevel, type MediaAsset } from '@/lib/media'
import { shouldPlayHeroMotion, type HeroMotionItem, type HeroPhoto } from '@/lib/hero'

function HeroPhotoTile({ photo }: { photo: HeroPhoto }) {
  const [failureLevel, setFailureLevel] = useState(0)
  useEffect(() => { setFailureLevel(0) }, [photo.asset.src, photo.asset.fallback?.src])
  const asset = mediaForFailureLevel(photo.asset, failureLevel)
  return <Link href={`/products/${photo.key}`} className={`hero-photo-tile hero-photo-${photo.key}`} aria-label={`Explore ${photo.label}`}>
    <span className="hero-photo-frame">
      {asset ? <Image src={asset.src} alt={asset.alt} fill sizes={photo.key === 'shiro' ? '(max-width: 760px) 65vw, 35vw' : '(max-width: 760px) 38vw, 20vw'} style={{ objectFit: 'cover', objectPosition: `${asset.focalPoint.x}% ${asset.focalPoint.y}%` }} onError={() => setFailureLevel((level) => Math.min(level + 1, 2))} /> : <span className="hero-photo-unavailable">Photo unavailable</span>}
    </span>
    <span className="hero-photo-name">{photo.label} <span aria-hidden="true">↗</span></span>
  </Link>
}

function FallingPhoto({ item, index }: { item: HeroMotionItem; index: number }) {
  const [failureLevel, setFailureLevel] = useState(0)
  useEffect(() => { setFailureLevel(0) }, [item.asset.src, item.asset.fallback?.src])
  const asset = mediaForFailureLevel(item.asset, failureLevel)
  if (!asset) return null
  return <span className={`hero-fall-item hero-fall-${index + 1} hero-fall-${item.kind}`} data-asset-slot={item.kind === 'ingredient' ? `hero-ingredient-${item.key}` : undefined}>
    <span className="hero-fall-art"><Image src={asset.src} alt="" fill sizes="72px" style={{ objectFit: item.kind === 'ingredient' ? 'contain' : 'cover', objectPosition: `${asset.focalPoint.x}% ${asset.focalPoint.y}%` }} onError={() => setFailureLevel((level) => Math.min(level + 1, 2))} /></span>
  </span>
}

export function HeroMedia({ asset, editorialPhoto, photos, motion }: { asset?: MediaAsset; editorialPhoto?: MediaAsset; photos: readonly HeroPhoto[]; motion: readonly HeroMotionItem[] }) {
  const [sceneReady,setSceneReady]=useState(false)
  const [sceneFailed,setSceneFailed]=useState(false)
  const [editorialFailed,setEditorialFailed]=useState(false)
  const onSceneReady=useCallback(()=>setSceneReady(true),[])
  const onSceneFailure=useCallback(()=>{setSceneReady(false);setSceneFailed(true)},[])
  useEffect(()=>{setEditorialFailed(false)},[editorialPhoto?.src])
  const [failureLevel, setFailureLevel] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const [documentVisible, setDocumentVisible] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(true)
  const visualRef = useRef<HTMLDivElement>(null)

  useEffect(() => { setFailureLevel(0) }, [asset?.src, asset?.fallback?.src])
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = () => setReducedMotion(query.matches)
    const syncVisibility = () => setDocumentVisible(!document.hidden)
    syncPreference()
    syncVisibility()
    query.addEventListener('change', syncPreference)
    document.addEventListener('visibilitychange', syncVisibility)
    // If observation is unsupported, leave motion paused rather than running offscreen.
    const observer = typeof IntersectionObserver === 'undefined' ? undefined : new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { threshold: 0.1 })
    if (visualRef.current) observer?.observe(visualRef.current)
    return () => {
      query.removeEventListener('change', syncPreference)
      document.removeEventListener('visibilitychange', syncVisibility)
      observer?.disconnect()
    }
  }, [])

  const displayedAsset = mediaForFailureLevel(asset, failureLevel)
  const hasBowl = isApprovedMedia(displayedAsset)
  const visibleMotion = hasBowl ? motion.filter((item) => item.kind === 'ingredient') : motion
  const playing = shouldPlayHeroMotion({ inView, documentVisible, reducedMotion, userPaused })
  const showScene = !hasBowl && !sceneFailed
  const showEditorial = !hasBowl && !sceneReady && !editorialFailed && isApprovedMedia(editorialPhoto)
  const activeScene = showScene && sceneReady
  const layout = hasBowl ? 'bowl' : activeScene ? 'scene' : showEditorial ? 'editorial' : photos.length ? 'collection' : 'empty'

  return <div className={`hero-visual hero-visual-${layout}`} ref={visualRef} data-motion-state={playing ? 'playing' : 'paused'}>
    {hasBowl ? <div className="hero-bowl-photo" data-asset-slot="hero-bowl">
      <Image src={displayedAsset.src} alt={displayedAsset.alt} fill priority sizes="(max-width: 760px) 94vw, 48vw" style={{ objectFit: 'contain', objectPosition: `${displayedAsset.focalPoint.x}% ${displayedAsset.focalPoint.y}%` }} onError={() => setFailureLevel((level) => Math.min(level + 1, 2))} />
    </div> : activeScene ? <div className="hero-scene-label" role="img" aria-label="Illustrated wooden platter with three bowls of ground spices, chickpeas, red chili peppers and green leaves">3D ingredient illustration</div> : showEditorial && editorialPhoto ? <div className="hero-editorial-photo">
      <Image src={editorialPhoto.src} alt={editorialPhoto.alt} fill unoptimized={editorialPhoto.storageLocation==='licensed-external'} referrerPolicy="no-referrer" sizes="(max-width: 760px) 94vw, 48vw" style={{objectFit:'cover'}} onError={()=>setEditorialFailed(true)} />
      <span className="hero-editorial-credit">Illustrative spice photo · {editorialPhoto.ownershipOrCredit} · {editorialPhoto.license} · <Link href="/photo-credits">Photo credits</Link></span>
    </div> : photos.length ? <div className="hero-photo-collection" aria-label="Featured Ethiopian product photography" data-photo-count={photos.length}>
      {photos.map((photo) => <HeroPhotoTile key={photo.key} photo={photo} />)}
    </div> : <div className="hero-photo-empty"><span>Explore the MEBAA collection</span><Link href="/products" className="text-link">Browse products ↗</Link></div>}
    {showScene && <div className="hero-scene-layer"><HeroScene playing={playing} onReady={onSceneReady} onFailure={onSceneFailure} /></div>}
    {activeScene && <div className="hero-scene-products">{photos.map(photo=><Link key={photo.key} href={`/products/${photo.key}`}>{photo.label} ↗</Link>)}</div>}
    {!activeScene && !showEditorial && visibleMotion.length > 0 && <div className="hero-fall-layer" aria-hidden="true">
      {visibleMotion.map((item, index) => <FallingPhoto key={`${item.kind}-${item.key}`} item={item} index={index} />)}
    </div>}
    {(activeScene || (!showEditorial && visibleMotion.length > 0)) && !reducedMotion && <button type="button" className="hero-motion-toggle" onClick={() => setUserPaused((paused) => !paused)}>
      {userPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      <span>{userPaused ? 'Resume motion' : 'Pause motion'}</span>
    </button>}
  </div>
}
