import { products, type MeasurementUnit, type Product } from './content.ts'

export const PACKAGING_OPTIONS = ['To be discussed', 'Bulk packaging', 'Retail packaging', 'Custom requirements'] as const
export type InquiryItem = { slug: string; quantity: number; unit: MeasurementUnit; packaging: string }
const STORAGE_KEY = 'mebaa-inquiry-basket-v1'
let memoryFallback: InquiryItem[] = []
let storageWriteFailed = false
const productBySlug = new Map(products.filter((product) => product.status === 'published').map((product) => [product.slug, product]))

export function validateInquiryItems(value: unknown): InquiryItem[] {
  if (!Array.isArray(value)) return []
  const seen = new Set<string>()
  const items: InquiryItem[] = []
  for (const candidate of value) {
    if (!candidate || typeof candidate !== 'object') continue
    const item = candidate as Record<string, unknown>
    const product = typeof item.slug === 'string' ? productBySlug.get(item.slug) : undefined
    if (!product || product.status !== 'published' || seen.has(product.slug)) continue
    if (typeof item.quantity !== 'number' || !Number.isFinite(item.quantity) || item.quantity <= 0) continue
    if (!product.supportedUnits.includes(item.unit as MeasurementUnit)) continue
    if (typeof item.packaging !== 'string' || !isSupportedPackaging(product, item.packaging)) continue
    seen.add(product.slug)
    items.push({ slug: product.slug, quantity: Number(item.quantity), unit: item.unit as MeasurementUnit, packaging: item.packaging })
  }
  return items
}

export function isSupportedPackaging(product: Product, packaging: string) {
  return (product.packaging?.length ? product.packaging : PACKAGING_OPTIONS as readonly string[]).includes(packaging)
}

export function readInquiryBasket(): InquiryItem[] {
  if (typeof window === 'undefined') return []
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === null) {
      if (!storageWriteFailed) memoryFallback = []
      return memoryFallback
    }
    if (storageWriteFailed) return memoryFallback
    const valid = validateInquiryItems(JSON.parse(stored))
    memoryFallback = valid
    return valid
  } catch {
    return memoryFallback
  }
}

export function handleInquiryStorageEvent(event: Pick<StorageEvent, 'key' | 'newValue'>) {
  if (event.key === null || event.key === STORAGE_KEY) {
    storageWriteFailed = false
    if (event.newValue === null) memoryFallback = []
  }
}

export function writeInquiryBasket(value: unknown): boolean {
  if (typeof window === 'undefined') return false
  const items = validateInquiryItems(value)
  memoryFallback = items
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    storageWriteFailed = false
  } catch {
    storageWriteFailed = true
    // Keep the in-memory basket usable when browser storage is unavailable.
  }
  window.dispatchEvent(new Event('mebaa-basket-change'))
  return true
}

export function addInquiryProduct(slug: string): boolean {
  const product = productBySlug.get(slug)
  if (!product) return false
  const items = readInquiryBasket()
  if (!items.some((item) => item.slug === slug)) {
    items.push({ slug, quantity: 1, unit: product.supportedUnits[0], packaging: product.packaging?.[0] ?? PACKAGING_OPTIONS[0] })
  }
  return writeInquiryBasket(items)
}

export function hasInquiryProduct(slug: string) {
  return readInquiryBasket().some((item) => item.slug === slug)
}
