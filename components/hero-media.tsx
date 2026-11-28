'use client'

import Image from 'next/image'
import { useState } from 'react'
import { isApprovedMedia, type MediaAsset } from '@/lib/media'

export function HeroMedia({ asset }: { asset?: MediaAsset }) {
  const [failureLevel, setFailureLevel] = useState(0)
  const displayedAsset = failureLevel === 0 ? asset : failureLevel === 1 ? asset?.fallback : undefined
  return <div className={`hero-image ${isApprovedMedia(displayedAsset) ? 'hero-image-asset' : 'hero-image-placeholder'}`} data-asset-slot="hero-bowl" role={isApprovedMedia(displayedAsset) ? undefined : 'img'} aria-label={isApprovedMedia(displayedAsset) ? undefined : 'Approved hero photography needed: Ethiopian spices, herbs, and pulses'}>
    {isApprovedMedia(displayedAsset) ? <Image src={displayedAsset.src} alt={displayedAsset.alt} fill priority sizes="(max-width: 760px) 100vw, 70vw" style={{ objectFit: 'cover', objectPosition: `${displayedAsset.focalPoint.x}% ${displayedAsset.focalPoint.y}%` }} onError={() => setFailureLevel((level) => Math.min(level + 1, 2))} /> : <span>APPROVED ETHIOPIAN FOOD PHOTOGRAPHY<br />TO BE PROVIDED</span>}
  </div>
}
