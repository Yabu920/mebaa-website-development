'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { ProductVisual } from '@/components/product-visual'
import type { Product } from '@/lib/content'
import { isApprovedMedia } from '@/lib/media'
import { focusTrapTarget, galleryImageCount, galleryKeyboardAction, nextGalleryIndex } from '@/lib/gallery'

export function ProductGallery({ color, number, name, images = [], video }: { color: string; number: number; name: string; images?: Product['images']; video?: Product['video'] }) {
  const [selected, setSelected] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const approvedImages = images.filter(isApprovedMedia)
  const imageCount = galleryImageCount(approvedImages)
  const currentView = Math.min(selected, imageCount - 1)
  const move = (direction: number) => setSelected((current) => nextGalleryIndex(Math.min(current, imageCount - 1), direction, imageCount))
  useEffect(() => { if (!approvedImages.length) setZoomed(false); setSelected((current) => Math.min(current, imageCount - 1)) }, [imageCount, approvedImages.length])
  useEffect(() => {
    if (!zoomed) return
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : triggerRef.current
    const priorOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      const action = galleryKeyboardAction(event.key)
      if (action === 'close') { event.preventDefault(); setZoomed(false) }
      if (action === 'previous') { event.preventDefault(); move(-1) }
      if (action === 'next') { event.preventDefault(); move(1) }
      if (event.key === 'Tab') {
        const focusable = Array.from(document.querySelectorAll<HTMLElement>('.gallery-lightbox button:not([disabled])'))
        const currentIndex = focusable.indexOf(document.activeElement as HTMLElement)
        const targetIndex = focusTrapTarget(currentIndex, event.shiftKey, focusable.length)
        if (targetIndex !== null) { event.preventDefault(); focusable[targetIndex]?.focus() }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    closeRef.current?.focus()
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = priorOverflow; previousFocus?.focus() }
  }, [zoomed, imageCount])
  const visual = (view: number, variant: 'main' | 'thumbnail') => <ProductVisual key={approvedImages[view]?.src ?? 'placeholder'} color={color} number={((number + view - 1) % 4) + 1} variant={variant} label={`${name}, approved product image unavailable`} asset={approvedImages[view]} />
  return <div className="detail-visual-column">
    {approvedImages.length > 0 ? <button ref={triggerRef} className="gallery-main" type="button" onClick={() => setZoomed(true)} aria-label={`Zoom product image: ${name}`}>
      {visual(currentView, 'main')}<span className="gallery-zoom"><ZoomIn aria-hidden="true" /> Zoom image</span>
    </button> : <div className="gallery-main gallery-main-static">{visual(0, 'main')}</div>}
    {approvedImages.length > 1 && <div className="product-thumbnails" role="group" aria-label={`${name} image views`}>
      {approvedImages.map((image, view) => <button type="button" className={view === currentView ? 'thumbnail-selected' : ''} key={`${image.src}-${view}`} onClick={() => setSelected(view)} aria-label={`Show ${name} image ${view + 1}: ${image.alt}`} aria-pressed={selected === view}>{visual(view, 'thumbnail')}</button>)}
    </div>}
    {!approvedImages.length && <p className="asset-note">Approved product photography has not been supplied yet.</p>}
    {video && <section className="product-video"><h2>Product video</h2><video controls preload="metadata" playsInline aria-label={video.title}><source src={video.src} type={video.mime}/></video><p>{video.title}</p></section>}
    {zoomed && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={`${name} image viewer`} onMouseDown={(event) => { if (event.target === event.currentTarget) setZoomed(false) }}><button ref={closeRef} type="button" onClick={() => setZoomed(false)} aria-label="Close image viewer"><X aria-hidden="true" /></button>{imageCount > 1 && <button type="button" className="gallery-previous" onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft aria-hidden="true" /></button>}<div className="gallery-lightbox-image">{visual(currentView, 'main')}</div>{imageCount > 1 && <button type="button" className="gallery-next" onClick={() => move(1)} aria-label="Next image"><ChevronRight aria-hidden="true" /></button>}</div>}
  </div>
}
