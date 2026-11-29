export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All products', queryValue: '', description: 'Explore the entire MEBAA collection.' },
  { id: 'spice-blends', label: 'Spice blends', queryValue: 'Spice blends', description: 'Traditional Ethiopian blends, rich in flavor.' },
  { id: 'flours-pulses', label: 'Flours & pulses', queryValue: 'Flours & pulses', description: 'Familiar ingredients for everyday Ethiopian cooking.' },
  { id: 'herbs-spices', label: 'Herbs & spices', queryValue: 'Herbs & spices', description: 'Aromatic herbs and individual spices.' },
] as const

export type ProductCategoryId = (typeof PRODUCT_CATEGORIES)[number]['id']
export const categoryForQuery = (value: string | null): ProductCategoryId =>
  PRODUCT_CATEGORIES.find((category) => category.queryValue.toLowerCase() === (value ?? '').toLowerCase())?.id ?? 'all'

export function categoryHref(id: ProductCategoryId, currentQuery = '') {
  const params = new URLSearchParams()
  const category = PRODUCT_CATEGORIES.find((item) => item.id === id)
  if (category?.queryValue) params.set('category', category.queryValue)
  if (currentQuery.trim()) params.set('q', currentQuery.trim())
  const query = params.toString()
  return `/products${query ? `?${query}` : ''}`
}

export function categoryMatches(productCategory: string, id: ProductCategoryId) {
  if (id === 'all') return true
  if (id === 'herbs-spices') return productCategory === 'Herbs' || productCategory === 'Spices'
  return PRODUCT_CATEGORIES.find((item) => item.id === id)?.label === productCategory
}

// The category configuration is the shared source for header, catalog and footer.
export const COLLECTION_CATEGORIES = PRODUCT_CATEGORIES.filter((category) => category.id !== 'all')
export type CollectionCategoryId = Exclude<ProductCategoryId, 'all'>

export function groupPublishedProducts<T extends { category: string; status: string }>(items: readonly T[]) {
  const published = items.filter((item) => item.status === 'published')
  return COLLECTION_CATEGORIES.map((category) => ({
    ...category,
    products: published.filter((item) => categoryMatches(item.category, category.id)),
  }))
}
