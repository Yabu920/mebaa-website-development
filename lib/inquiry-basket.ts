export type InquiryItem = { slug: string; quantity: number; packaging: string }

const STORAGE_KEY = 'mebaa-inquiry-basket-v1'

export function readInquiryBasket(): InquiryItem[] {
  if (typeof window === 'undefined') return []
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (!Array.isArray(stored)) return []
    return stored.filter((item): item is InquiryItem => Boolean(item && typeof item.slug === 'string' && Number.isFinite(item.quantity) && item.quantity > 0 && typeof item.packaging === 'string'))
  } catch {
    return []
  }
}

export function writeInquiryBasket(items: InquiryItem[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  window.dispatchEvent(new Event('mebaa-basket-change'))
}

export function addInquiryProduct(slug: string) {
  const items = readInquiryBasket()
  if (!items.some((item) => item.slug === slug)) items.push({ slug, quantity: 1, packaging: 'To be discussed' })
  writeInquiryBasket(items)
}
