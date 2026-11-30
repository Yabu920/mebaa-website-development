import { isApprovedMedia, type HeroIngredientKey, type MediaAsset } from './media.ts'

export const HERO_PRODUCT_KEYS = ['shiro', 'berbere', 'mitmita'] as const
export type HeroProductKey = typeof HERO_PRODUCT_KEYS[number]
export type HeroPhoto = { key: HeroProductKey; label: string; asset: MediaAsset }
export type HeroMotionItem = { key: string; asset: MediaAsset; kind: 'ingredient' | 'photo-accent' }

const productLabels: Record<HeroProductKey, string> = {
  shiro: 'Shiro', berbere: 'Berbere', mitmita: 'Mitmita',
}

export const HERO_INGREDIENT_KEYS: readonly HeroIngredientKey[] = [
  'shiro', 'berbere', 'mitmita', 'chili-peppers', 'chickpeas', 'herb-leaves',
]

// A dedicated bowl photograph takes priority. These separately labeled photos
// are an interim editorial composition, not a photograph of a shared platter.
export function selectHeroPhotos(assets: Partial<Record<HeroProductKey, MediaAsset | undefined>>): HeroPhoto[] {
  return HERO_PRODUCT_KEYS.flatMap((key) => {
    const asset = assets[key]
    return isApprovedMedia(asset) ? [{ key, label: productLabels[key], asset }] : []
  })
}

export function selectHeroMotion(
  ingredients: Partial<Record<HeroIngredientKey, MediaAsset | undefined>>,
  photos: readonly HeroPhoto[],
): HeroMotionItem[] {
  const isolated = HERO_INGREDIENT_KEYS.flatMap((key) => {
    const asset = ingredients[key]
    return isApprovedMedia(asset) ? [{ key, asset, kind: 'ingredient' as const }] : []
  })
  if (isolated.length) return isolated
  return photos.filter(({ asset }) => isApprovedMedia(asset)).slice(0, 3).map(({ key, asset }) => ({
    key, asset, kind: 'photo-accent' as const,
  }))
}

export function shouldPlayHeroMotion(state: {
  inView: boolean
  documentVisible: boolean
  reducedMotion: boolean
  userPaused: boolean
}): boolean {
  return state.inView && state.documentVisible && !state.reducedMotion && !state.userPaused
}
