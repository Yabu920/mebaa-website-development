'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionEyebrow } from '@/components/site'
import { products } from '@/lib/content'
import { ProductVisual } from '@/components/product-visual'

const categories = ['All products', 'Spice blends', 'Flours & pulses', 'Herbs & spices']
const categoryAnchor = (category: string) => category === 'Spice blends' ? 'spice-blends' : category === 'Flours & pulses' ? 'flours-pulses' : 'herbs-spices'

export function ProductCatalog() {
  const [selected, setSelected] = useState('All products')
  const filtered = selected === 'All products' ? products : products.filter((product) => selected === 'Herbs & spices' ? ['Herbs', 'Spices'].includes(product.category) : product.category === selected)
  return <>
    <div className="catalog-filter" role="group" aria-label="Filter products by category">{categories.map((category) => <button type="button" key={category} className={selected === category ? 'filter-active' : ''} aria-pressed={selected === category} onClick={() => setSelected(category)}>{category}</button>)}</div>
    <div className="catalog-grid">{filtered.map((item) => <Link href={`/products/${item.slug}`} className="product-card" key={item.slug} id={products.find((product) => product.category === item.category)?.slug === item.slug ? categoryAnchor(item.category) : undefined} aria-label={`${item.name}, ${item.category}: ${item.descriptor}`}><ProductVisual color={item.color} number={(products.indexOf(item) % 4) + 1} variant="catalog" label={`${item.name} product illustration`} /><div className="product-card-meta"><div><span className="product-category">{item.category}</span><h3>{item.name}</h3><p>{item.descriptor}</p></div><span className="product-add"><ArrowUpRight /></span></div></Link>)}</div>
    <p className="catalog-note"><SectionEyebrow>PRODUCT INFORMATION</SectionEyebrow>Product specifications, availability, and packaging options are confirmed directly for each inquiry.</p>
  </>
}
