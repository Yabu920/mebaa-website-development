'use client'

import { useEffect, useState } from 'react'
import { Check, ShoppingBag } from 'lucide-react'
import { addInquiryProduct, hasInquiryProduct } from '@/lib/inquiry-basket'

export function AddToInquiry({ slug, name }: { slug: string; name: string }) {
  const [added, setAdded] = useState(false)
  useEffect(() => {
    const sync = () => setAdded(hasInquiryProduct(slug))
    sync()
    window.addEventListener('mebaa-basket-change', sync)
    window.addEventListener('storage', sync)
    return () => { window.removeEventListener('mebaa-basket-change', sync); window.removeEventListener('storage', sync) }
  }, [slug])
  return <button type="button" className="button button-rust" onClick={() => { addInquiryProduct(slug); setAdded(hasInquiryProduct(slug)) }} aria-pressed={added} aria-live="polite">{added ? <Check aria-hidden="true" /> : <ShoppingBag aria-hidden="true" />}{added ? `${name} added to inquiry` : 'Add to inquiry basket'}</button>
}
