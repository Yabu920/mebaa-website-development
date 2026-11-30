import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { articles, companyProfile, products } from '../lib/content.ts'
import { addInquiryProduct, handleInquiryStorageEvent, readInquiryBasket, validateInquiryItems, writeInquiryBasket, parseInquiryQuantity, MAX_INQUIRY_QUANTITY } from '../lib/inquiry-basket.ts'
import { isApprovedMedia, mediaForFailureLevel, suppliedMediaReferences, getPrimaryProductImage, getJournalAsset, mediaAssets } from '../lib/media.ts'
import { PRODUCT_CATEGORIES, categoryForQuery, categoryHref, categoryMatches, groupPublishedProducts } from '../lib/categories.ts'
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
  assert.deepEqual(companyProfile, { social: [] })
})

test('each product maps to its uploaded PNG with accurate intrinsic dimensions', () => {
  const files = { abish: 'abish', senafich: 'senafich', 'koseret-powder': 'koseret', bula: 'bula', shiro: 'shiro', mitmita: 'mitmita', berbere: 'berbere', besso: 'besso' }
  assert.equal(products.length, Object.keys(files).length)
  for (const product of products) {
    const image = getPrimaryProductImage(product.images)
    assert.ok(image, `missing approved photo for ${product.slug}`)
    assert.equal(image.src, `/media/products/${files[product.slug]}.png`)
    const bytes = readFileSync(new URL(`../public${image.src}`, import.meta.url))
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
    assert.equal(bytes.readUInt32BE(16), image.width)
    assert.equal(bytes.readUInt32BE(20), image.height)
    assert.ok(image.alt.includes(product.name.split(' ')[0]))
    assert.ok(!suppliedMediaReferences.some((reference) => reference.src === image.src))
  }
})

test('original logo is a transparent full wordmark used for branding and icons', () => {
  const logo = mediaAssets.branding
  assert.ok(isApprovedMedia(logo))
  assert.equal(logo.src, '/media/branding/mebaa-logo.png')
  assert.equal(logo.includesWordmark, true)
  assert.equal(mediaAssets.favicon, logo)
  const bytes = readFileSync(new URL(`../public${logo.src}`, import.meta.url))
  assert.equal(bytes.readUInt32BE(16), logo.width)
  assert.equal(bytes.readUInt32BE(20), logo.height)
  assert.equal(bytes[25], 6, 'logo PNG must retain an alpha channel')
})

test('media approval requires a documented source, license, owner or credit, alt text, dimensions, focal point, and explicit approval', () => {
  const approved = {
    src: '/images/ethiopian-spices.webp', source: 'Company-owned media library', license: 'Company-owned original photograph', ownershipOrCredit: 'MEBAA', storageLocation: 'local',
    approvalStatus: 'approved', alt: 'A ceramic bowl of Ethiopian spice blend on a wooden table', width: 1600, height: 1200, focalPoint: { x: 52, y: 48 },
  }
  assert.equal(isApprovedMedia(approved), true)
  for (const invalid of [
    { ...approved, approvalStatus: 'pending' },
    { ...approved, source: '' },
    { ...approved, license: '' },
    { ...approved, ownershipOrCredit: '' },
    { ...approved, alt: '' },
    { ...approved, width: 0 },
    { ...approved, focalPoint: { x: 101, y: 50 } },
  ]) assert.equal(isApprovedMedia(invalid), false)
  assert.equal(isApprovedMedia({ ...approved, src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.webp', storageLocation: 'company-controlled' }), true)
  assert.equal(isApprovedMedia({ ...approved, src: 'https://third-party.example/image.webp', storageLocation: 'local' }), false)
  const fallback = { ...approved, src: '/images/ethiopian-spices-fallback.webp' }
  const asset = { ...approved, fallback }
  assert.equal(mediaForFailureLevel(asset, 0), asset)
  assert.equal(mediaForFailureLevel(asset, 1), fallback)
  assert.equal(mediaForFailureLevel(asset, 2), undefined)
  assert.equal(mediaForFailureLevel({ ...asset, fallback: { ...fallback, approvalStatus: 'pending' } }, 1), undefined)
})

test('unlicensed supplied references remain documented but unpublished', () => {
  assert.equal(suppliedMediaReferences.length, 11)
  assert.ok(suppliedMediaReferences.every((image) => image.approvalStatus === 'pending' && image.rights.includes('unverified') && image.width > 0 && image.height > 0 && image.alt && image.source && image.ownershipOrCredit))
})

test('draft products cannot enter public inquiry selection', () => {
  const draft = products.find(({ slug }) => slug === 'berbere')
  const previousStatus = draft.status
  draft.status = 'draft'
  try {
    assert.deepEqual(validateInquiryItems([{ slug: 'berbere', quantity: 1, unit: 'kg', packaging: 'To be discussed' }]), [])
    assert.equal(addInquiryProduct('berbere'), false)
  } finally { draft.status = previousStatus }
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
    { slug: 'bula', quantity: 0.25, unit: 'lb', packaging: 'To be discussed' },
    { slug: 'bula', quantity: 1, unit: 'gallon', packaging: 'Bulk packaging' },
    { slug: 'besso', quantity: 1, unit: 'kg', packaging: 'Unlisted packaging' },
  ])
  assert.deepEqual(accepted, [
    { slug: 'berbere', quantity: 3, unit: 'kg', packaging: 'Bulk packaging' },
    { slug: 'shiro', quantity: 1.5, unit: 'kg', packaging: 'Bulk packaging' },
    { slug: 'bula', quantity: 0.25, unit: 'lb', packaging: 'To be discussed' },
  ])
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
  const writeFailure = mockBrowser({ failWrite: true })
  writeFailure.values.set('mebaa-inquiry-basket-v1', JSON.stringify([{ slug: 'berbere', quantity: 1, unit: 'kg', packaging: 'To be discussed' }]))
  writeInquiryBasket([{ slug: 'mitmita', quantity: 2, unit: 'lb', packaging: 'Retail packaging' }])
  assert.deepEqual(readInquiryBasket(), [{ slug: 'mitmita', quantity: 2, unit: 'lb', packaging: 'Retail packaging' }])
  writeFailure.values.clear()
  handleInquiryStorageEvent({ key: null, newValue: null })
  assert.deepEqual(readInquiryBasket(), [])
  delete globalThis.window
})

test('RFQ validates required fields and formats without retaining personal details in basket data', () => {
  const buyer = { name: '', company: '', email: 'bad-email', phone: 'x', businessType: '', destination: '', shippingPreferences: '', additionalRequirements: '' }
  const errors = validateBuyer(buyer)
  for (const field of requiredBuyerFields) assert.ok(errors[field])
  assert.match(errors.email, /valid/)
  assert.match(errors.phone, /valid/)
  const digitsMissing = validateBuyer({ ...buyer, name: 'Buyer', email: 'buyer@example.com', phone: '+()---', businessType: 'Importer', destination: 'Canada' })
  assert.match(digitsMissing.phone, /valid/)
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
  assert.equal(focusTrapTarget(-1, false, 1), 0)
  assert.equal(focusTrapTarget(-1, true, 3), 2)
})

test('journal routes have unique slugs and consolidated readable sections', () => {
  const slugs = articles.map(({ slug }) => slug)
  assert.equal(new Set(slugs).size, slugs.length)
  assert.ok(articles.every(({ title, description, sections }) => title.length > 0 && description.length > 0 && sections.length > 0))
})


test('media validation safely rejects malformed values and non-approved storage paths', () => {
  const approved = { src: '/images/spice.webp', source: 'Owner', license: 'Owned', ownershipOrCredit: 'MEBAA', storageLocation: 'local', approvalStatus: 'approved', alt: 'Spice', width: 1200, height: 900, focalPoint: { x: 50, y: 50 } }
  for (const value of [null, undefined, [], 42, {}, { approvalStatus: 'approved' }, { ...approved, source: 1 }, { ...approved, focalPoint: null }, { ...approved, width: '1200' }, { ...approved, src: '//example.com/image.png' }, { ...approved, src: '/images/%2e%2e/image.webp' }, { ...approved, src: '/images/%5cimage.webp' }, { ...approved, src: '/api/data' }, { ...approved, src: 'https://example.com/image.webp', storageLocation: 'company-controlled' }, { ...approved, src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com.evil.example/image.webp', storageLocation: 'company-controlled' }]) assert.equal(isApprovedMedia(value), false)
  assert.equal(isApprovedMedia(approved), true)
  assert.equal(getPrimaryProductImage([{ ...approved, src: '/images/pending.webp', approvalStatus: 'pending', kind: 'product' }, { ...approved, src: '/images/packaging.webp', kind: 'packaging' }, { ...approved, kind: 'product' }])?.src, approved.src)
  assert.equal(getPrimaryProductImage([{ ...approved, kind: 'packaging' }]), undefined)
  assert.equal(getJournalAsset('constructor'), undefined)
})

test('quantity drafts allow decimals and reject empty, nonfinite and excessive values', () => {
  for (const value of ['', ' ', '0', '-1', 'Infinity', 'NaN', String(MAX_INQUIRY_QUANTITY + 1)]) assert.equal(parseInquiryQuantity(value), undefined)
  assert.equal(parseInquiryQuantity('0.005'), 0.005)
  assert.equal(parseInquiryQuantity('1.5'), 1.5)
  assert.equal(validateInquiryItems([{ slug: 'berbere', quantity: MAX_INQUIRY_QUANTITY + 1, unit: 'kg', packaging: 'To be discussed' }]).length, 0)
})

test('corrupt stored data does not resurrect stale basket and unrelated storage events are ignored', () => {
  const { values } = mockBrowser()
  try {
    writeInquiryBasket([{ slug: 'berbere', quantity: 1, unit: 'kg', packaging: 'To be discussed' }])
    assert.equal(handleInquiryStorageEvent({ key: 'unrelated', newValue: null }), false)
    assert.equal(handleInquiryStorageEvent({ key: null, newValue: null, storageArea: {} }), false)
    assert.equal(readInquiryBasket().length, 1)
    values.set('mebaa-inquiry-basket-v1', '{bad')
    assert.deepEqual(readInquiryBasket(), [])
  } finally { delete globalThis.window }
})

test('category groups expose only published products and preserve category query links', () => {
  const groups = groupPublishedProducts([...products, { ...products[0], slug: 'draft-example', status: 'draft' }])
  assert.deepEqual(groups.map(({ id, products: items }) => [id, items.length]), [
    ['spice-blends', 2], ['flours-pulses', 3], ['herbs-spices', 3],
  ])
  assert.deepEqual(groups[0].products.map((item) => item.slug), ['berbere', 'mitmita'])
  assert.deepEqual(groups[1].products.map((item) => item.slug), ['shiro', 'bula', 'besso'])
  assert.deepEqual(groups[2].products.map((item) => item.slug), ['koseret-powder', 'senafich', 'abish'])
  for (const group of groups) {
    assert.equal(categoryForQuery(new URL(categoryHref(group.id), 'https://example.test').searchParams.get('category')), group.id)
    assert.ok(group.products.every((item) => item.status === 'published'))
  }
  assert.equal(new Set(groups.flatMap((group) => group.products.map((item) => item.slug))).size, 8)
})
