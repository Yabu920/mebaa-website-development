export type MediaAsset = {
  src: string
  alt: string
  width: number
  height: number
  focalPoint: { x: number; y: number }
  credit?: string
  license?: string
  fallback?: MediaAsset
}

export type MediaSlot =
  | 'hero-bowl'
  | 'hero-falling-ingredient'
  | 'company'
  | 'packaging'
  | 'journal'
  | 'branding'
  | 'favicon'

export type JournalAssetKey = 'ethiopian-spices' | 'farm-to-global-markets' | 'versatility-of-shiro'
export const journalAssets: Record<JournalAssetKey, MediaAsset | undefined> = {
  'ethiopian-spices': undefined,
  'farm-to-global-markets': undefined,
  'versatility-of-shiro': undefined,
}

export const mediaAssets: Record<MediaSlot, MediaAsset | undefined> = {
  'hero-bowl': undefined,
  'hero-falling-ingredient': undefined,
  company: undefined,
  packaging: undefined,
  journal: undefined,
  branding: undefined,
  favicon: undefined,
}

export function getJournalAsset(slug: string) {
  return slug in journalAssets ? journalAssets[slug as JournalAssetKey] ?? mediaAssets.journal : mediaAssets.journal
}

export function isApprovedMedia(asset: MediaAsset | undefined): asset is MediaAsset {
  return Boolean(asset?.src && asset.alt.trim() && Number.isFinite(asset.width) && Number.isFinite(asset.height) && asset.width > 0 && asset.height > 0 && Number.isFinite(asset.focalPoint.x) && Number.isFinite(asset.focalPoint.y) && asset.focalPoint.x >= 0 && asset.focalPoint.x <= 100 && asset.focalPoint.y >= 0 && asset.focalPoint.y <= 100)
}
