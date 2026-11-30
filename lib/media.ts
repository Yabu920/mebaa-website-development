import { editorialSources, allowedEditorialUrls } from './editorial-sources.ts'

export type MediaApprovalStatus = 'pending' | 'approved' | 'rejected'

export type MediaAsset = {
  src: string
  source: string
  license: string
  ownershipOrCredit: string
  storageLocation: 'local' | 'company-controlled' | 'licensed-external'
  approvalStatus: MediaApprovalStatus
  alt: string
  width: number
  height: number
  focalPoint: { x: number; y: number }
  fallback?: MediaAsset
  includesWordmark?: boolean
  editorialCreditId?: string
}

// Local uploads authorized for website use by the owner on 2026-11-30.
// This does not approve the older external reference URLs below.
const uploadedMedia = {
  source: 'Original file uploaded by the project owner on 2026-11-30',
  license: 'Website use authorized by the project owner on 2026-11-30',
  ownershipOrCredit: 'Supplied by MEBAA',
  storageLocation: 'local',
  approvalStatus: 'approved',
} as const

export const mebaaLogo: MediaAsset = {
  ...uploadedMedia,
  src: '/media/branding/mebaa-logo.png',
  alt: 'MEBAA logo with green and orange leaves and the MEBAA wordmark',
  width: 2172,
  height: 724,
  focalPoint: { x: 50, y: 50 },
  includesWordmark: true,
}

export const productPhotoAssets = {
  abish: { ...uploadedMedia, kind: 'product', src: '/media/products/abish.png', width: 1100, height: 1100, alt: 'Golden Abish powder in a wooden bowl beside seeds on a spoon and green leaves', focalPoint: { x: 64, y: 48 } },
  senafich: { ...uploadedMedia, kind: 'product', src: '/media/products/senafich.png', width: 667, height: 668, alt: 'Senafich mustard powder in a glass bowl with a golden spoon', focalPoint: { x: 50, y: 50 } },
  'koseret-powder': { ...uploadedMedia, kind: 'product', src: '/media/products/koseret.png', width: 480, height: 320, alt: 'Dried Koseret leaves in a green and red woven basket with loose leaves on a white surface', focalPoint: { x: 50, y: 50 } },
  bula: { ...uploadedMedia, kind: 'product', src: '/media/products/bula.png', width: 1440, height: 1440, alt: 'White Bula flour in a decorated Ethiopian ceramic bowl on a white background', focalPoint: { x: 50, y: 52 } },
  shiro: { ...uploadedMedia, kind: 'product', src: '/media/products/shiro.png', width: 1667, height: 1667, alt: 'Shiro flour in a ceramic bowl with chickpeas, garlic and a wooden spoon on a wooden table', focalPoint: { x: 50, y: 60 } },
  mitmita: { ...uploadedMedia, kind: 'product', src: '/media/products/mitmita.png', width: 480, height: 534, alt: 'Bright orange-red Mitmita spice in a blue-rimmed bowl beside peppercorns', focalPoint: { x: 67, y: 49 } },
  berbere: { ...uploadedMedia, kind: 'product', src: '/media/products/berbere.png', width: 800, height: 800, alt: 'Red Berbere spice in a carved ceramic bowl with a wooden spoon and woven cloth', focalPoint: { x: 50, y: 50 } },
  besso: { ...uploadedMedia, kind: 'product', src: '/media/products/besso.png', width: 2048, height: 2048, alt: 'Light roasted Besso barley flour in a dark patterned bowl on a white background', focalPoint: { x: 50, y: 54 } },
} satisfies Record<string, MediaAsset & { kind: 'product' }>

export type SuppliedMediaReference = {
  name: string
  src: string
  source: string
  alt: string
  width: number
  height: number
  focalPoint: { x: number; y: number }
  approvalStatus: 'pending'
  rights: 'commercial use unverified; design reference only'
  ownershipOrCredit: 'User-provided reference; original rights holder not verified'
}

export const suppliedMediaReferences: SuppliedMediaReference[] = [
  { name: 'abish-1', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/abish-1.jfif-nihMsLvJQdslXXOz4ffH5NBcsW1kXh.jpeg', source: 'User-provided reference URL', alt: 'Golden-brown Abish spice powder in a dark wooden bowl with seeds and green leaves', width: 1100, height: 1100, focalPoint: { x: 64, y: 48 }, approvalStatus: 'pending', rights: 'commercial use unverified; design reference only', ownershipOrCredit: 'User-provided reference; original rights holder not verified' },
  { name: 'senafich-1', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/senafich-1.jfif-LURBDC3tUtlbusmEkHcjK7hmHMxl1L.jpeg', source: 'User-provided reference URL', alt: 'Ground Senafich mustard powder in a glass bowl with a golden spoon', width: 667, height: 667, focalPoint: { x: 51, y: 51 }, approvalStatus: 'pending', rights: 'commercial use unverified; design reference only', ownershipOrCredit: 'User-provided reference; original rights holder not verified' },
  { name: 'koseret-1', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/koseret-1.jfif-SdAM1RXAgbFMSxtTJQIQGODRc2xVjJ.jpeg', source: 'User-provided reference URL', alt: 'Dried Koseret herbs heaped in a woven basket with loose leaves on a white surface', width: 480, height: 320, focalPoint: { x: 50, y: 48 }, approvalStatus: 'pending', rights: 'commercial use unverified; design reference only', ownershipOrCredit: 'User-provided reference; original rights holder not verified' },
  { name: 'beso-1', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/beso-1.jfif-QDsGdtp7Oawz7HiOL6LjAfftBt1EGs.jpeg', source: 'User-provided reference URL', alt: 'Light roasted barley flour in a dark Ethiopian-style bowl against a white background', width: 1600, height: 1600, focalPoint: { x: 50, y: 50 }, approvalStatus: 'pending', rights: 'commercial use unverified; design reference only', ownershipOrCredit: 'User-provided reference; original rights holder not verified' },
  { name: 'bula-1', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bula-1.jfif-lMtCSGemQp6WhSzmrSx2FsbS9Gipz4.jpeg', source: 'User-provided reference URL', alt: 'White Bula flour in a hand-painted Ethiopian ceramic bowl', width: 1440, height: 1920, focalPoint: { x: 50, y: 45 }, approvalStatus: 'pending', rights: 'commercial use unverified; design reference only', ownershipOrCredit: 'User-provided reference; original rights holder not verified' },
  { name: 'shiro-1', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/shiro-1.jfif-pghHrDuufgSkPYa2y3itU8D8Gdi9HH.jpeg', source: 'User-provided reference URL', alt: 'Shiro flour in a ceramic bowl with chickpeas, garlic, and spices on a wooden table', width: 1600, height: 1600, focalPoint: { x: 50, y: 47 }, approvalStatus: 'pending', rights: 'commercial use unverified; design reference only', ownershipOrCredit: 'User-provided reference; original rights holder not verified' },
  { name: 'mitmita-1', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mitmita-1.jfif-w6FN4JyngguQuSvpEmrWxDA59NjWSU.jpeg', source: 'User-provided reference URL', alt: 'Vivid red Mitmita spice in a blue-rimmed bowl beside whole peppercorns', width: 480, height: 480, focalPoint: { x: 67, y: 49 }, approvalStatus: 'pending', rights: 'commercial use unverified; design reference only', ownershipOrCredit: 'User-provided reference; original rights holder not verified' },
  { name: 'berbere-1', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/berbere-1.jfif-DciQSycApwk5DV31IiVsOJdOa2TB3X.jpeg', source: 'User-provided reference URL', alt: 'Rich red Berbere spice blend in a carved ceramic bowl with a wooden spoon', width: 800, height: 800, focalPoint: { x: 50, y: 50 }, approvalStatus: 'pending', rights: 'commercial use unverified; design reference only', ownershipOrCredit: 'User-provided reference; original rights holder not verified' },
  { name: 'global-market', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/global-market.jfif-oU2WCUiRDjaFQ0Mva170RyKDkQ4Zn7.jpeg', source: 'User-provided reference URL', alt: 'Pale green illustrated globe with fine lines connecting regions', width: 602, height: 600, focalPoint: { x: 50, y: 50 }, approvalStatus: 'pending', rights: 'commercial use unverified; design reference only', ownershipOrCredit: 'User-provided reference; original rights holder not verified' },
  { name: 'origin-image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/origin-image.jfif-ncI3KIgO6TMrGykG4waAkTk2NIRKtt.jpeg', source: 'User-provided reference URL', alt: 'Green agricultural hills and patchwork farm plots in Ethiopia', width: 1785, height: 1305, focalPoint: { x: 52, y: 55 }, approvalStatus: 'pending', rights: 'commercial use unverified; design reference only', ownershipOrCredit: 'User-provided reference; original rights holder not verified' },
  { name: 'hero-image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hero-image.jfif-clHxim75qi4Xm4Emsb1jkE2sRvcvUA.jpeg', source: 'User-provided reference URL', alt: 'Overhead Ethiopian spice bowls, herbs, and carved wooden utensils on woven cloth', width: 1344, height: 896, focalPoint: { x: 50, y: 50 }, approvalStatus: 'pending', rights: 'commercial use unverified; design reference only', ownershipOrCredit: 'User-provided reference; original rights holder not verified' },
]

export type MediaSlot = 'hero-bowl' | 'company' | 'branding' | 'favicon'
export type HeroIngredientKey = 'shiro' | 'berbere' | 'mitmita' | 'chili-peppers' | 'chickpeas' | 'herb-leaves'
export type EditorialAssetKey = 'origins' | 'origin-story' | 'about' | 'processing' | 'packaging' | 'quality' | 'global-markets' | 'partnership' | 'contact' | 'journal'
export type JournalAssetKey = 'ethiopian-spices' | 'farm-to-global-markets' | 'versatility-of-shiro'

export const heroIngredientAssets: Record<HeroIngredientKey, MediaAsset | undefined> = {
  shiro: undefined,
  berbere: undefined,
  mitmita: undefined,
  'chili-peppers': undefined,
  chickpeas: undefined,
  'herb-leaves': undefined,
}

// Curated external previews are temporary until the local caching script is run.
// This switch is only changed by scripts/cache-editorial-photos.mjs after all files exist.
const USE_LOCAL_EDITORIAL = false
function editorialPhoto(id: typeof editorialSources[number]['id'], fallback: MediaAsset): MediaAsset {
  const item = editorialSources.find((source) => source.id === id)!
  return {
    src: USE_LOCAL_EDITORIAL ? `/media/editorial/${id}.jpg` : item.src,
    source: item.source, license: item.license, ownershipOrCredit: item.author,
    storageLocation: USE_LOCAL_EDITORIAL ? 'local' : 'licensed-external',
    approvalStatus: 'approved', alt: item.alt, width: item.width, height: item.height,
    focalPoint: { x: 50, y: 50 }, editorialCreditId: id, fallback,
  }
}
export const heroEditorialPhoto = editorialPhoto('spice-bowls', productPhotoAssets.berbere)

export const editorialAssets: Record<EditorialAssetKey, MediaAsset | undefined> = {
  origins: editorialPhoto('farmland', productPhotoAssets.shiro),
  'origin-story': editorialPhoto('mitmita-preparation', productPhotoAssets.mitmita),
  about: editorialPhoto('spice-bowls', productPhotoAssets.berbere),
  processing: editorialPhoto('mitmita-preparation', productPhotoAssets.mitmita),
  packaging: editorialPhoto('carton', productPhotoAssets.besso),
  quality: editorialPhoto('berbere-ingredients', productPhotoAssets.berbere),
  'global-markets': editorialPhoto('port', productPhotoAssets.shiro),
  partnership: editorialPhoto('food', productPhotoAssets.shiro),
  contact: editorialPhoto('spice-bowls', productPhotoAssets.berbere),
  journal: editorialPhoto('food', productPhotoAssets.shiro),
}
export const journalAssets: Record<JournalAssetKey, MediaAsset | undefined> = {
  'ethiopian-spices': editorialPhoto('berbere-ingredients', productPhotoAssets.berbere),
  'farm-to-global-markets': editorialPhoto('farmland', productPhotoAssets.shiro),
  'versatility-of-shiro': editorialPhoto('shiro-meal', productPhotoAssets.shiro),
}
export const mediaAssets: Record<MediaSlot, MediaAsset | undefined> = {
  'hero-bowl': undefined, // Do not present generic spice photography as the MEBAA platter.
  company: editorialPhoto('spice-bowls', productPhotoAssets.berbere),
  branding: mebaaLogo,
  favicon: mebaaLogo,
}

export function getJournalAsset(slug: string) {
  return Object.prototype.hasOwnProperty.call(journalAssets, slug) ? journalAssets[slug as JournalAssetKey] : undefined
}

// Keep this host in sync with next.config.mjs. Adding a host requires explicit review.
const APPROVED_MEDIA_HOST = 'hebbkx1anhila5yf.public.blob.vercel-storage.com'

function nonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function validMediaSource(src: unknown, storage: unknown): boolean {
  if (typeof src !== 'string' || src !== src.trim() || /[\\\u0000-\u0020\u007f]/.test(src)) return false
  try {
    if (storage === 'local') {
      if (!src.startsWith('/') || src.startsWith('//') || /[?#]/.test(src)) return false
      const decoded = decodeURIComponent(src)
      if (/[\\\u0000-\u001f\u007f]/.test(decoded) || decoded.startsWith('//') || decoded.includes('%') || decoded.split('/').some((part) => part === '.' || part === '..')) return false
      return /\.(?:avif|webp|png|jpe?g|gif|svg|ico)$/i.test(decoded)
    }
    if (storage === 'licensed-external') return allowedEditorialUrls.has(src)
    if (storage !== 'company-controlled') return false
    const url = new URL(src)
    return url.protocol === 'https:' && url.hostname === APPROVED_MEDIA_HOST &&
      !url.port && !url.username && !url.password && !url.hash && url.pathname !== '/'
  } catch {
    return false
  }
}

export function isApprovedMedia(value: unknown): value is MediaAsset {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const asset = value as Partial<MediaAsset>
  const focal = asset.focalPoint
  if (asset.storageLocation === 'licensed-external' && !editorialSources.some((item) =>
    item.id === asset.editorialCreditId && item.src === asset.src && item.source === asset.source &&
    item.license === asset.license && item.author === asset.ownershipOrCredit)) return false
  return asset.approvalStatus === 'approved' &&
    nonEmptyString(asset.source) && nonEmptyString(asset.license) &&
    nonEmptyString(asset.ownershipOrCredit) && nonEmptyString(asset.alt) &&
    validMediaSource(asset.src, asset.storageLocation) &&
    typeof asset.width === 'number' && Number.isSafeInteger(asset.width) && asset.width > 0 &&
    typeof asset.height === 'number' && Number.isSafeInteger(asset.height) && asset.height > 0 &&
    !!focal && typeof focal.x === 'number' && Number.isFinite(focal.x) && focal.x >= 0 && focal.x <= 100 &&
    typeof focal.y === 'number' && Number.isFinite(focal.y) && focal.y >= 0 && focal.y <= 100
}

// Pending or malformed assets must not mask a later approved primary photograph.
export function getPrimaryProductImage(images?: readonly (MediaAsset & { kind: string })[]): MediaAsset | undefined {
  return images?.find((image) => isApprovedMedia(image) && image.kind === 'product')
}

export function mediaForFailureLevel(asset: MediaAsset | undefined, failureLevel: number): MediaAsset | undefined {
  const candidate = failureLevel === 0 ? asset : failureLevel === 1 ? asset?.fallback : undefined
  return isApprovedMedia(candidate) ? candidate : undefined
}
