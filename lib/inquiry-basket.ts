import { products, type MeasurementUnit, type Product } from './content.ts'

export const PACKAGING_OPTIONS = ['To be discussed', 'Bulk packaging', 'Retail packaging', 'Custom requirements'] as const
export type InquiryItem = { slug: string; quantity: number; unit: MeasurementUnit; packaging: string }
const STORAGE_KEY = 'mebaa-inquiry-basket-v1'
let memoryFallback: InquiryItem[] = []
let storageWriteFailed = false
// This is a technical numeric bound, not a verified commercial order limit.
export const MAX_INQUIRY_QUANTITY = Number.MAX_SAFE_INTEGER

export function isValidInquiryQuantity(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 && value <= MAX_INQUIRY_QUANTITY
}

export function parseInquiryQuantity(value: string): number | undefined {
  if (!value.trim()) return undefined
  const number = Number(value)
  return isValidInquiryQuantity(number) ? number : undefined
}

function publishedProduct(slug: string,catalog:readonly Product[]) {
  return catalog.find((product) => product.slug === slug && product.status === 'published')
}

export function validateInquiryItems(value: unknown,catalog:readonly Product[]=products): InquiryItem[] {
  if (!Array.isArray(value)) return []
  const seen = new Set<string>()
  const items: InquiryItem[] = []
  for (const candidate of value) {
    if (!candidate || typeof candidate !== 'object') continue
    const item = candidate as Record<string, unknown>
    const product = typeof item.slug === 'string' ? publishedProduct(item.slug,catalog) : undefined
    if (!product || product.status !== 'published' || seen.has(product.slug)) continue
    if (!isValidInquiryQuantity(item.quantity)) continue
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

export function readInquiryBasket(catalog:readonly Product[]=products): InquiryItem[] {
  if (typeof window === 'undefined') return []
  let stored: string | null
  try {
    stored = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return validateInquiryItems(memoryFallback,catalog)
  }
  if (storageWriteFailed) return validateInquiryItems(memoryFallback,catalog)
  try {
    memoryFallback = stored === null ? [] : validateInquiryItems(JSON.parse(stored),catalog)
  } catch {
    // Corrupt persisted JSON is not a reason to resurrect an old basket.
    memoryFallback = []
  }
  return memoryFallback
}

export function handleInquiryStorageEvent(event: Pick<StorageEvent, 'key' | 'newValue'> & Partial<Pick<StorageEvent, 'storageArea'>>,catalog:readonly Product[]=products) {
  if (event.key !== null && event.key !== STORAGE_KEY) return false
  try {
    if (event.storageArea && typeof window !== 'undefined' && event.storageArea !== window.localStorage) return false
  } catch {
    // Storage may be unavailable; still process a relevant event's payload.
  }
  storageWriteFailed = false
  try {
    memoryFallback = event.newValue === null ? [] : validateInquiryItems(JSON.parse(event.newValue),catalog)
  } catch {
    memoryFallback = []
  }
  return true
}

export function writeInquiryBasket(value: unknown,catalog:readonly Product[]=products): boolean {
  if (typeof window === 'undefined') return false
  const items = validateInquiryItems(value,catalog)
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

export function addInquiryProduct(slug: string,catalog:readonly Product[]=products): boolean {
  const product = publishedProduct(slug,catalog)
  if (!product || !product.supportedUnits.length) return false
  const items = readInquiryBasket(catalog)
  if (!items.some((item) => item.slug === slug)) {
    items.push({ slug, quantity: 1, unit: product.supportedUnits[0], packaging: product.packaging?.[0] ?? PACKAGING_OPTIONS[0] })
  }
  return writeInquiryBasket(items,catalog)
}

export function hasInquiryProduct(slug: string,catalog:readonly Product[]=products) {
  return readInquiryBasket(catalog).some((item) => item.slug === slug)
}
