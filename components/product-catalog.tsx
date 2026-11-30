'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { ArrowUpRight, Flame, Search, Sprout, Wheat } from 'lucide-react'
import { SectionEyebrow } from '@/components/site'
import { usePublicCatalog } from '@/components/catalog-context'
import { getPrimaryProductImage } from '@/lib/media'
import { ProductVisual } from '@/components/product-visual'
import { categoryForQuery, categoryMatches, groupPublishedProducts } from '@/lib/categories'

const categoryIcons = { 'spice-blends': Flame, 'flours-pulses': Wheat, 'herbs-spices': Sprout }

export function ProductCatalog() {
  const publishedProducts=usePublicCatalog()
  const groups=useMemo(()=>groupPublishedProducts(publishedProducts),[publishedProducts])
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const selected = categoryForQuery(searchParams.get('category'))
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [sort, setSort] = useState(searchParams.get('sort') ?? 'featured')
  useEffect(() => { setQuery(searchParams.get('q') ?? ''); setSort(searchParams.get('sort') ?? 'featured') }, [searchParams])
  const updateUrl = (key: string, value: string, historyMode: 'push' | 'replace' = 'replace') => {
    const next = new URLSearchParams(window.location.search)
    if (value) next.set(key, value); else next.delete(key)
    const href = `${pathname}${next.size ? `?${next.toString()}` : ''}`
    if (historyMode === 'push') window.history.pushState(null, '', href)
    else window.history.replaceState(null, '', href)
  }
  const filtered = useMemo(() => {
    const matches = publishedProducts.filter((product) => {
      const matchesCategory = categoryMatches(product.category, selected)
      const queryMatches = `${product.name} ${product.category} ${product.descriptor} ${product.note}`.toLowerCase().includes(query.trim().toLowerCase())
      return matchesCategory && queryMatches
    })
    return sort === 'name-desc' ? [...matches].sort((a, b) => b.name.localeCompare(a.name)) : sort === 'name-asc' ? [...matches].sort((a, b) => a.name.localeCompare(b.name)) : matches
  }, [selected, query, sort,publishedProducts])
  return <>
    <section className="catalog-collection" aria-labelledby="catalog-categories-heading">
      <div className="catalog-collection-heading"><h2 id="catalog-categories-heading">Browse by category</h2><button type="button" className="catalog-all-button" aria-pressed={selected === 'all'} onClick={() => updateUrl('category', '', 'push')}>All products <span>({publishedProducts.length})</span></button></div>
      <div className="catalog-category-grid">
        {groups.map((category) => {
          const Icon = categoryIcons[category.id]
          return <button key={category.id} type="button" className={`catalog-category-card${selected === category.id ? ' catalog-category-active' : ''}`} aria-pressed={selected === category.id} onClick={() => updateUrl('category', category.queryValue, 'push')}>
            <span className="catalog-category-icon"><Icon aria-hidden="true" /></span>
            <span className="catalog-category-copy"><strong>{category.label}</strong><span>{category.description}</span><small>{category.products.length} {category.products.length === 1 ? 'product' : 'products'}</small></span>
            <ArrowUpRight className="catalog-category-arrow" aria-hidden="true" />
          </button>
        })}
      </div>
    </section>
    <section className="catalog-results" aria-labelledby="catalog-results-heading">
    <h2 id="catalog-results-heading">{selected === 'all' ? 'All products' : groups.find((category) => category.id === selected)?.label}</h2>
    <div className="catalog-controls"><label className="catalog-search"><Search aria-hidden="true" /><span className="sr-only">Search products</span><input type="search" value={query} onChange={(event) => { setQuery(event.target.value); updateUrl('q', event.target.value) }} placeholder="Search products" /></label><label className="catalog-sort">Sort by<select value={sort} onChange={(event) => { setSort(event.target.value); updateUrl('sort', event.target.value === 'featured' ? '' : event.target.value) }}><option value="featured">Featured</option><option value="name-asc">Name: A to Z</option><option value="name-desc">Name: Z to A</option></select></label></div>
    <p className="catalog-result-count" aria-live="polite">{`${filtered.length} ${filtered.length === 1 ? 'product' : 'products'}${selected !== 'all' ? ` in ${groups.find((category) => category.id === selected)?.label}` : ''}`}</p>
    {filtered.length ? <div className="catalog-grid">{filtered.map((item) => <Link href={`/products/${item.slug}`} className="product-card" key={item.slug} aria-label={`${item.name}, ${item.category}: ${item.descriptor}`}><ProductVisual color={item.color} number={(publishedProducts.indexOf(item) % 4) + 1} variant="catalog" label={`${item.name}, approved product image unavailable`} asset={getPrimaryProductImage(item.images)} /><div className="product-card-meta"><div><span className="product-category">{item.category}</span><h3>{item.name}</h3><p>{item.descriptor}</p></div><span className="product-add"><ArrowUpRight /></span></div></Link>)}</div> : <div className="catalog-empty"><h2>No matching products</h2><p>Try a different search or clear the selected category.</p><button type="button" className="button button-green" onClick={() => { setQuery(''); window.history.replaceState(null, '', pathname) }}>Clear filters</button></div>}
    </section>
    <div className="catalog-note"><SectionEyebrow>PRODUCT INFORMATION</SectionEyebrow><span>Product specifications, availability, and packaging options are confirmed directly for each inquiry.</span></div>
  </>
}
