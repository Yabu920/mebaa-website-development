export type MediaApprovalStatus = 'pending' | 'approved' | 'rejected'

export type MediaAsset = {
  src: string
  source: string
  license: string
  ownershipOrCredit: string
  storageLocation: 'local' | 'company-controlled'
  approvalStatus: MediaApprovalStatus
  alt: string
  width: number
  height: number
  focalPoint: { x: number; y: number }
  fallback?: MediaAsset
  includesWordmark?: boolean
}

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

export const editorialAssets: Record<EditorialAssetKey, MediaAsset | undefined> = {
  origins: undefined,
  'origin-story': undefined,
  about: undefined,
  processing: undefined,
  packaging: undefined,
  quality: undefined,
  'global-markets': undefined,
  partnership: undefined,
  contact: undefined,
  journal: undefined,
}

export const journalAssets: Record<JournalAssetKey, MediaAsset | undefined> = {
  'ethiopian-spices': undefined,
  'farm-to-global-markets': undefined,
  'versatility-of-shiro': undefined,
}

export const mediaAssets: Record<MediaSlot, MediaAsset | undefined> = {
  'hero-bowl': undefined,
  company: undefined,
  branding: undefined,
  favicon: undefined,
}

export function getJournalAsset(slug: string) {
  return slug in journalAssets ? journalAssets[slug as JournalAssetKey] : undefined
}

export function isApprovedMedia(asset: MediaAsset | undefined): asset is MediaAsset {
  return Boolean(
    asset?.approvalStatus === 'approved' && asset.source.trim() && asset.license.trim() && asset.ownershipOrCredit.trim() && asset.alt.trim() &&
    ((asset.storageLocation === 'local' && asset.src.startsWith('/') && !asset.src.startsWith('//')) || (asset.storageLocation === 'company-controlled' && asset.src.startsWith('https://')) && asset.src.length > 8) &&
    Number.isSafeInteger(asset.width) && Number.isSafeInteger(asset.height) && asset.width > 0 && asset.height > 0 &&
    Number.isFinite(asset.focalPoint.x) && Number.isFinite(asset.focalPoint.y) &&
    asset.focalPoint.x >= 0 && asset.focalPoint.x <= 100 && asset.focalPoint.y >= 0 && asset.focalPoint.y <= 100
  )
}

export function mediaForFailureLevel(asset: MediaAsset | undefined, failureLevel: number): MediaAsset | undefined {
  const candidate = failureLevel === 0 ? asset : failureLevel === 1 ? asset?.fallback : undefined
  return isApprovedMedia(candidate) ? candidate : undefined
}
