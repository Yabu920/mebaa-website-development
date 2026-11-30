'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { mediaForFailureLevel, type MediaAsset } from '@/lib/media'

export type ProductVisualVariant = 'main' | 'catalog' | 'related' | 'thumbnail'

export function ProductVisual({ color, number, variant, label, asset }: { color: string; number: number; variant: ProductVisualVariant; label: string; asset?: MediaAsset }) {
  const [failedSource, setFailedSource] = useState(false)
  const [failedFallback, setFailedFallback] = useState(false)
  useEffect(() => { setFailedSource(false); setFailedFallback(false) }, [asset?.src, asset?.fallback?.src])
  const displayedAsset = mediaForFailureLevel(asset, failedSource ? (failedFallback ? 2 : 1) : 0)
  if (displayedAsset && !(failedSource && failedFallback)) return <div className={`product-art product-art-${variant} product-art-photo`} role="img" aria-label={displayedAsset.alt || label}>
    <Image unoptimized={displayedAsset.src.startsWith('/api/cms-media/')} src={displayedAsset.src} alt={displayedAsset.alt || label} fill sizes={variant === 'main' ? '(max-width: 760px) 94vw, 52vw' : '(max-width: 760px) 50vw, 25vw'} style={{ objectFit: variant === 'main' ? 'contain' : 'cover', objectPosition: `${displayedAsset.focalPoint.x}% ${displayedAsset.focalPoint.y}%` }} onError={() => { if (failedSource) setFailedFallback(true); else setFailedSource(true) }} />
    {variant !== 'thumbnail' && <span className="media-credit">{displayedAsset.ownershipOrCredit}</span>}
  </div>
  return <div className={`product-art product-art-${variant} product-art-${number}`} style={{ '--spice': color } as React.CSSProperties} role="img" aria-label={label}><span className="bowl-shadow" /><span className="spice-pile" /><span className="product-leaf" /><span className="asset-placeholder-label">APPROVED PRODUCT PHOTO NEEDED</span></div>
}
