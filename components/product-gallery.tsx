'use client'

import { useEffect, useRef, useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import { ProductVisual } from '@/components/product-visual'
import type { Product } from '@/lib/content'

export function ProductGallery({ color, number, name, images = [] }: { color: string; number: number; name: string; images?: Product['images'] }) {
  const [selected, setSelected] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!zoomed) return
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setZoomed(false) }
    document.addEventListener('keydown', closeOnEscape)
    closeRef.current?.focus()
    return () => { document.removeEventListener('keydown', closeOnEscape); previousFocus?.focus() }
  }, [zoomed])
  const views = [0, 1, 2]
  const viewNumber = ((number + selected - 1) % 4) + 1
  return <div className="detail-visual-column">
    <button ref={triggerRef} className="gallery-main" type="button" onClick={() => setZoomed(true)} aria-label={`Zoom product image: ${name}`}>
      {images[selected] ? <img className="product-photo" src={images[selected].src} alt={images[selected].alt || `${name} product image`} /> : <ProductVisual color={color} number={viewNumber} variant="main" label={`${name}, illustrative product view ${selected + 1}`} />}<span className="gallery-zoom"><ZoomIn aria-hidden="true" /> Zoom image</span>
    </button>
    <div className="product-thumbnails" role="group" aria-label={`${name} image views`}>
      {views.map((view) => <button type="button" className={view === selected ? 'thumbnail-selected' : ''} key={view} onClick={() => setSelected(view)} aria-label={`Show ${name} image view ${view + 1}`} aria-pressed={selected === view}>{images[view] ? <img className="product-photo" src={images[view].src} alt="" /> : <ProductVisual color={color} number={((number + view - 1) % 4) + 1} variant="thumbnail" label="" />}</button>)}
    </div>
    <p className="asset-note">Illustrative artwork only · approved product photography will replace these image slots</p>
    {zoomed && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={`${name} image zoom`} onClick={() => setZoomed(false)} onKeyDown={(event) => { if (event.key === 'Escape') setZoomed(false) }}><button ref={closeRef} type="button" onClick={() => setZoomed(false)} aria-label="Close image zoom"><X /></button><div onClick={(event) => event.stopPropagation()}>{images[selected] ? <img className="product-photo" src={images[selected].src} alt={images[selected].alt || `${name} product image`} /> : <ProductVisual color={color} number={viewNumber} variant="main" label={`${name}, enlarged illustrative product view`} />}</div></div>}
  </div>
}
