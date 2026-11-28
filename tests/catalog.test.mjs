import assert from 'node:assert/strict'
import test from 'node:test'
import { articles, companyProfile, products } from '../lib/content.ts'
import { addInquiryProduct, readInquiryBasket, validateInquiryItems, writeInquiryBasket } from '../lib/inquiry-basket.ts'
import { PRODUCT_CATEGORIES, categoryForQuery, categoryHref, categoryMatches } from '../lib/categories.ts'
import { validateBuyer, requiredBuyerFields } from '../lib/rfq.ts'
import { focusTrapTarget, galleryImageCount, galleryKeyboardAction, nextGalleryIndex } from '../lib/gallery.ts'

function mockBrowser({ failRead = false, failWrite = false } = {}) {
  const values = new Map()
  let dispatches = 0
  globalThis.window = {
    localStorage: {
      getItem(key) { if (failRead) throw new Error('storage blocked'); return values.get(key) ?? null },
      setItem(key, value) { if (failWrite) throw new Error('quota'); values.set(key, value) },
    },
    dispatchEvent() { dispatches += 1; return true },
  }
  return { values, dispatches: () => dispatches }
}

test('catalog has unique product slugs and every required Phase 1 item', () => {
  const slugs = products.map(({ slug }) => slug)
  assert.equal(new Set(slugs).size, slugs.length)
  for (const slug of ['berbere', 'mitmita', 'shiro', 'bula', 'besso', 'koseret-powder', 'senafich', 'abish']) assert.ok(slugs.includes(slug), `missing product: ${slug}`)
})

test('product model carries validated extensible fields without unsupported claims', () => {
  for (const product of products) {
    assert.ok(product.name && product.category && product.descriptor)
    assert.ok(product.supportedUnits.length > 0)
    assert.equal(product.status, 'published')
    assert.ok(Array.isArray(product.specifications ?? []))
    assert.ok(Array.isArray(product.packaging ?? []))
    assert.ok(Array.isArray(product.images ?? []))
    assert.ok(Array.isArray(product.faqs ?? []))
    assert.ok(Array.isArray(product.documents ?? []))
  }
  assert.deepEqual(companyProfile, {})
})

test('category identifiers and generated links match the catalog query contract', () => {
  assert.equal(categoryForQuery('Spice blends'), 'spice-blends')
  assert.equal(categoryForQuery('Flours & pulses'), 'flours-pulses')
  assert.equal(categoryForQuery('Herbs & spices'), 'herbs-spices')
  assert.equal(categoryForQuery('invalid'), 'all')
  assert.equal(categoryHref('spice-blends'), '/products?category=Spice+blends')
  assert.equal(categoryHref('herbs-spices', 'shiro'), '/products?category=Herbs+%26+spices&q=shiro')
  assert.equal(PRODUCT_CATEGORIES.length, 4)
  assert.equal(categoryMatches('Herbs', 'herbs-spices'), true)
  assert.equal(categoryMatches('Spices', 'herbs-spices'), true)
  assert.equal(categoryMatches('Flours & pulses', 'spice-blends'), false)
})

test('inquiry basket validates slugs, quantities, units, packaging, and duplicates', () => {
  const berbere = products.find(({ slug }) => slug === 'berbere')
  const accepted = validateInquiryItems([
    { slug: 'berbere', quantity: 3, unit: 'kg', packaging: 'Bulk packaging' },
    { slug: 'berbere', quantity: 8, unit: 'lb', packaging: 'Retail packaging' },
    { slug: 'unknown', quantity: 1, unit: 'kg', packaging: 'To be discussed' },
    { slug: 'mitmita', quantity: 0, unit: 'kg', packaging: 'Bulk packaging' },
    { slug: 'shiro', quantity: 1.5, unit: 'kg', packaging: 'Bulk packaging' },
    { slug: 'bula', quantity: 1, unit: 'gallon', packaging: 'Bulk packaging' },
    { slug: 'besso', quantity: 1, unit: 'kg', packaging: 'Unlisted packaging' },
  ])
  assert.deepEqual(accepted, [{ slug: 'berbere', quantity: 3, unit: 'kg', packaging: 'Bulk packaging' }])
  assert.ok(berbere.supportedUnits.includes('kg'))
})

test('basket adds unique entries and recovers when localStorage read/write throws', () => {
  const browser = mockBrowser()
  addInquiryProduct('berbere')
  addInquiryProduct('mitmita')
  addInquiryProduct('berbere')
  assert.equal(readInquiryBasket().length, 2)
  assert.equal(browser.dispatches(), 3)
  assert.equal(addInquiryProduct('../unknown'), false)
  writeInquiryBasket([{ slug: 'berbere', quantity: 4, unit: 'kg', packaging: 'To be discussed' }])
  assert.deepEqual(readInquiryBasket(), [{ slug: 'berbere', quantity: 4, unit: 'kg', packaging: 'To be discussed' }])
  mockBrowser({ failRead: true, failWrite: true })
  assert.deepEqual(readInquiryBasket(), [{ slug: 'berbere', quantity: 4, unit: 'kg', packaging: 'To be discussed' }])
  writeInquiryBasket([{ slug: 'mitmita', quantity: 2, unit: 'lb', packaging: 'Retail packaging' }])
  assert.deepEqual(readInquiryBasket(), [{ slug: 'mitmita', quantity: 2, unit: 'lb', packaging: 'Retail packaging' }])
  delete globalThis.window
})

test('RFQ validates required fields and formats without retaining personal details in basket data', () => {
  const buyer = { name: '', company: '', email: 'bad-email', phone: 'x', businessType: '', destination: '', shippingPreferences: '', additionalRequirements: '' }
  const errors = validateBuyer(buyer)
  for (const field of requiredBuyerFields) assert.ok(errors[field])
  assert.match(errors.email, /valid/)
  assert.match(errors.phone, /valid/)
  const valid = { ...buyer, name: 'Buyer', email: 'buyer@example.com', phone: '+1 202 555 0100', businessType: 'Importer', destination: 'Canada' }
  assert.deepEqual(validateBuyer(valid), {})
  const { values } = mockBrowser()
  writeInquiryBasket([{ slug: 'berbere', quantity: 1, unit: 'kg', packaging: 'To be discussed' }])
  assert.doesNotMatch(values.get('mebaa-inquiry-basket-v1'), /buyer@example|202 555|Importer|Canada/)
  delete globalThis.window
})

test('gallery navigation follows the supplied image count and wraps with arrow keys', () => {
  assert.equal(galleryImageCount(undefined), 1)
  assert.equal(galleryImageCount([]), 1)
  assert.equal(galleryImageCount([{}, {}, {}, {}]), 4)
  assert.equal(nextGalleryIndex(3, 1, 4), 0)
  assert.equal(nextGalleryIndex(0, -1, 4), 3)
  assert.equal(nextGalleryIndex(0, 1, 1), 0)
  assert.equal(galleryKeyboardAction('ArrowLeft'), 'previous')
  assert.equal(galleryKeyboardAction('ArrowRight'), 'next')
  assert.equal(galleryKeyboardAction('Escape'), 'close')
  assert.equal(galleryKeyboardAction('a'), null)
  assert.equal(focusTrapTarget(0, true, 3), 2)
  assert.equal(focusTrapTarget(2, false, 3), 0)
  assert.equal(focusTrapTarget(0, false, 1), 0)
  assert.equal(focusTrapTarget(-1, false, 1), null)
})

test('journal routes have unique slugs and consolidated readable sections', () => {
  const slugs = articles.map(({ slug }) => slug)
  assert.equal(new Set(slugs).size, slugs.length)
  assert.ok(articles.every(({ title, description, sections }) => title.length > 0 && description.length > 0 && sections.length > 0))
})
