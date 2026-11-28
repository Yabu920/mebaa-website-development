export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All products', queryValue: '' },
  { id: 'spice-blends', label: 'Spice blends', queryValue: 'Spice blends' },
  { id: 'flours-pulses', label: 'Flours & pulses', queryValue: 'Flours & pulses' },
  { id: 'herbs-spices', label: 'Herbs & spices', queryValue: 'Herbs & spices' },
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
