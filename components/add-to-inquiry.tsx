'use client'

import { useEffect, useState } from 'react'
import { Check, ShoppingBag } from 'lucide-react'
import { usePublicCatalog } from '@/components/catalog-context'
import { addInquiryProduct, handleInquiryStorageEvent, hasInquiryProduct } from '@/lib/inquiry-basket'

export function AddToInquiry({ slug, name }: { slug: string; name: string }) {
  const catalog=usePublicCatalog()
  const [added, setAdded] = useState(false)
  useEffect(() => {
    const sync = () => setAdded(hasInquiryProduct(slug,catalog))
    const syncExternal = (event: StorageEvent) => { if (handleInquiryStorageEvent(event,catalog)) sync() }
    sync()
    window.addEventListener('mebaa-basket-change', sync)
    window.addEventListener('storage', syncExternal)
    return () => { window.removeEventListener('mebaa-basket-change', sync); window.removeEventListener('storage', syncExternal) }
  }, [slug,catalog])
  return <button type="button" className="button button-rust" onClick={() => { addInquiryProduct(slug,catalog); setAdded(hasInquiryProduct(slug,catalog)) }} aria-pressed={added} aria-live="polite">{added ? <Check aria-hidden="true" /> : <ShoppingBag aria-hidden="true" />}{added ? `${name} added to inquiry` : 'Add to inquiry basket'}</button>
}
