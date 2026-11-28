import assert from 'node:assert/strict'
import test from 'node:test'
import { articles, companyProfile, products } from '../lib/content.ts'
import { addInquiryProduct, readInquiryBasket, writeInquiryBasket } from '../lib/inquiry-basket.ts'

test('the catalog has unique product slugs and every required Phase 1 item', () => {
  const slugs = products.map(({ slug }) => slug)
  assert.equal(new Set(slugs).size, slugs.length)
  for (const slug of ['berbere', 'mitmita', 'shiro', 'bula', 'besso', 'koseret-powder', 'senafich', 'abish']) {
    assert.ok(slugs.includes(slug), `missing product: ${slug}`)
  }
})

test('products expose CMS-ready optional fields without publishing unsupported claims', () => {
  for (const product of products) {
    assert.ok(product.name && product.category && product.descriptor)
    assert.ok(Array.isArray(product.specifications ?? []))
    assert.ok(Array.isArray(product.packaging ?? []))
    assert.ok(Array.isArray(product.images ?? []))
    assert.ok(Array.isArray(product.faqs ?? []))
    assert.ok(Array.isArray(product.documents ?? []))
  }
  assert.deepEqual(companyProfile, {})
})

test('inquiry basket persists unique selections and ignores invalid storage data', () => {
  const values = new Map()
  globalThis.window = {
    localStorage: { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) },
    dispatchEvent: () => true,
  }
  addInquiryProduct('berbere')
  addInquiryProduct('mitmita')
  addInquiryProduct('berbere')
  assert.deepEqual(readInquiryBasket(), [
    { slug: 'berbere', quantity: 1, packaging: 'To be discussed' },
    { slug: 'mitmita', quantity: 1, packaging: 'To be discussed' },
  ])
  values.set('mebaa-inquiry-basket-v1', 'invalid JSON')
  assert.deepEqual(readInquiryBasket(), [])
  delete globalThis.window
})

test('journal routes have unique slugs and readable summaries', () => {
  const slugs = articles.map(({ slug }) => slug)
  assert.equal(new Set(slugs).size, slugs.length)
  assert.ok(articles.every(({ title, description }) => title.length > 0 && description.length > 0))
})
