'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { MediaAsset } from '@/lib/media'

export type ProductVisualVariant = 'main' | 'catalog' | 'related' | 'thumbnail'

export function ProductVisual({ color, number, variant, label, asset }: { color: string; number: number; variant: ProductVisualVariant; label: string; asset?: MediaAsset }) {
  const [failedSource, setFailedSource] = useState(false)
  const [failedFallback, setFailedFallback] = useState(false)
  useEffect(() => { setFailedSource(false); setFailedFallback(false) }, [asset?.src])
  const displayedAsset = failedSource ? asset?.fallback : asset
  if (displayedAsset && !(failedSource && failedFallback)) return <div className={`product-art product-art-${variant} product-art-photo`} role="img" aria-label={displayedAsset.alt || label}>
    <Image src={displayedAsset.src} alt={displayedAsset.alt || label} fill sizes={variant === 'main' ? '(max-width: 760px) 94vw, 52vw' : '(max-width: 760px) 50vw, 25vw'} style={{ objectFit: 'cover', objectPosition: `${displayedAsset.focalPoint.x}% ${displayedAsset.focalPoint.y}%` }} onError={() => { if (failedSource) setFailedFallback(true); else setFailedSource(true) }} />
    {(displayedAsset.credit || displayedAsset.license) && <span className="media-credit">{[displayedAsset.credit, displayedAsset.license].filter(Boolean).join(' · ')}</span>}
  </div>
  return <div className={`product-art product-art-${variant} product-art-${number}`} style={{ '--spice': color } as React.CSSProperties} role="img" aria-label={label}><span className="bowl-shadow" /><span className="spice-pile" /><span className="product-leaf" /><span className="asset-placeholder-label">APPROVED PRODUCT PHOTO NEEDED</span></div>
}
