'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { isApprovedMedia, mediaForFailureLevel, type MediaAsset } from '@/lib/media'

export function HeroMedia({ asset }: { asset?: MediaAsset }) {
  const [failureLevel, setFailureLevel] = useState(0)
  useEffect(() => { setFailureLevel(0) }, [asset?.src, asset?.fallback?.src])
  const displayedAsset = mediaForFailureLevel(asset, failureLevel)
  const approved = isApprovedMedia(displayedAsset)
  return <div className={`hero-image ${approved ? 'hero-image-asset' : 'hero-image-placeholder'}`} data-asset-slot="hero-bowl" role={approved ? undefined : 'img'} aria-label={approved ? undefined : 'Approved hero photography needed: Ethiopian spices, herbs, and pulses'}>
    {approved ? <Image src={displayedAsset.src} alt={displayedAsset.alt} fill priority sizes="(max-width: 760px) 100vw, 70vw" style={{ objectFit: 'cover', objectPosition: `${displayedAsset.focalPoint.x}% ${displayedAsset.focalPoint.y}%` }} onError={() => setFailureLevel((level) => Math.min(level + 1, 2))} /> : <span>APPROVED ETHIOPIAN FOOD PHOTOGRAPHY<br />TO BE PROVIDED</span>}
  </div>
}

export function HeroIngredientImage({ asset }: { asset?: MediaAsset }) {
  const [failureLevel, setFailureLevel] = useState(0)
  useEffect(() => { setFailureLevel(0) }, [asset?.src, asset?.fallback?.src])
  const displayedAsset = mediaForFailureLevel(asset, failureLevel)
  if (!isApprovedMedia(displayedAsset)) return null
  return <Image src={displayedAsset.src} alt="" fill sizes="(max-width: 760px) 18vw, 10vw" style={{ objectFit: 'contain', objectPosition: `${displayedAsset.focalPoint.x}% ${displayedAsset.focalPoint.y}%` }} onError={() => setFailureLevel((level) => Math.min(level + 1, 2))} />
}
