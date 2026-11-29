'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { ArrowUpRight, Search } from 'lucide-react'
import { SectionEyebrow } from '@/components/site'
import { publishedProducts } from '@/lib/content'
import { getPrimaryProductImage } from '@/lib/media'
import { ProductVisual } from '@/components/product-visual'
import { PRODUCT_CATEGORIES, categoryForQuery, categoryMatches } from '@/lib/categories'

const categories = PRODUCT_CATEGORIES

export function ProductCatalog() {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const selected = categoryForQuery(searchParams.get('category'))
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [sort, setSort] = useState(searchParams.get('sort') ?? 'featured')
  useEffect(() => { setQuery(searchParams.get('q') ?? ''); setSort(searchParams.get('sort') ?? 'featured') }, [searchParams])
  const updateUrl = (key: string, value: string) => {
    const next = new URLSearchParams(window.location.search)
    if (value) next.set(key, value); else next.delete(key)
    window.history.replaceState(null, '', `${pathname}${next.size ? `?${next.toString()}` : ''}`)
  }
  const filtered = useMemo(() => {
    const matches = publishedProducts.filter((product) => {
      const matchesCategory = categoryMatches(product.category, selected)
      const queryMatches = `${product.name} ${product.category} ${product.descriptor} ${product.note}`.toLowerCase().includes(query.trim().toLowerCase())
      return matchesCategory && queryMatches
    })
    return sort === 'name-desc' ? [...matches].sort((a, b) => b.name.localeCompare(a.name)) : sort === 'name-asc' ? [...matches].sort((a, b) => a.name.localeCompare(b.name)) : matches
  }, [selected, query, sort])
  return <>
    <div className="catalog-controls"><label className="catalog-search"><Search aria-hidden="true" /><span className="sr-only">Search products</span><input type="search" value={query} onChange={(event) => { setQuery(event.target.value); updateUrl('q', event.target.value) }} placeholder="Search products" /></label><label className="catalog-sort">Sort by<select value={sort} onChange={(event) => { setSort(event.target.value); updateUrl('sort', event.target.value === 'featured' ? '' : event.target.value) }}><option value="featured">Featured</option><option value="name-asc">Name: A to Z</option><option value="name-desc">Name: Z to A</option></select></label></div>
    <div className="catalog-filter" role="group" aria-label="Filter products by category">{categories.map((category) => <button type="button" key={category.id} className={selected === category.id ? 'filter-active' : ''} aria-pressed={selected === category.id} onClick={() => updateUrl('category', category.queryValue)}>{category.label}</button>)}</div>
    <p className="catalog-result-count" aria-live="polite">{`${filtered.length} ${filtered.length === 1 ? 'product' : 'products'}${selected !== 'all' ? ` in ${categories.find((category) => category.id === selected)?.label}` : ''}`}</p>
    {filtered.length ? <div className="catalog-grid">{filtered.map((item) => <Link href={`/products/${item.slug}`} className="product-card" key={item.slug} aria-label={`${item.name}, ${item.category}: ${item.descriptor}`}><ProductVisual color={item.color} number={(publishedProducts.indexOf(item) % 4) + 1} variant="catalog" label={`${item.name}, approved product image unavailable`} asset={getPrimaryProductImage(item.images)} /><div className="product-card-meta"><div><span className="product-category">{item.category}</span><h3>{item.name}</h3><p>{item.descriptor}</p></div><span className="product-add"><ArrowUpRight /></span></div></Link>)}</div> : <div className="catalog-empty"><h2>No matching products</h2><p>Try a different search or clear the selected category.</p><button type="button" className="button button-green" onClick={() => { setQuery(''); window.history.replaceState(null, '', pathname) }}>Clear filters</button></div>}
    <div className="catalog-note"><SectionEyebrow>PRODUCT INFORMATION</SectionEyebrow><span>Product specifications, availability, and packaging options are confirmed directly for each inquiry.</span></div>
  </>
}
