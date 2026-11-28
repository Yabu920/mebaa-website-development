'use client'

import { useState } from 'react'
import { Check, ShoppingBag } from 'lucide-react'
import { addInquiryProduct } from '@/lib/inquiry-basket'

export function AddToInquiry({ slug, name }: { slug: string; name: string }) {
  const [added, setAdded] = useState(false)
  return <button type="button" className="button button-rust" onClick={() => { addInquiryProduct(slug); setAdded(true) }} aria-live="polite">{added ? <Check /> : <ShoppingBag />}{added ? `${name} added to inquiry` : 'Add to inquiry basket'}</button>
}
