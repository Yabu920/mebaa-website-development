import assert from 'node:assert/strict'
import test from 'node:test'
import { productPhotoAssets } from '../lib/media.ts'
import { selectHeroPhotos, selectHeroMotion, shouldPlayHeroMotion } from '../lib/hero.ts'

test('hero composition selects approved Shiro, Berbere and Mitmita in stable order', () => {
  const photos = selectHeroPhotos(productPhotoAssets)
  assert.deepEqual(photos.map(({ key }) => key), ['shiro', 'berbere', 'mitmita'])
  assert.equal(photos[0].asset.src, '/media/products/shiro.png')
  assert.deepEqual(selectHeroPhotos({ shiro: { ...productPhotoAssets.shiro, approvalStatus: 'pending' }, berbere: productPhotoAssets.berbere }).map(({ key }) => key), ['berbere'])
  assert.deepEqual(selectHeroPhotos({}), [])
})

test('separate approved ingredients take priority over decorative photo accents', () => {
  const photos = selectHeroPhotos(productPhotoAssets)
  assert.deepEqual(selectHeroMotion({}, photos).map(({ kind }) => kind), ['photo-accent', 'photo-accent', 'photo-accent'])
  assert.deepEqual(selectHeroMotion({ 'chili-peppers': { ...productPhotoAssets.berbere, approvalStatus: 'pending' } }, photos).map(({ kind }) => kind), ['photo-accent', 'photo-accent', 'photo-accent'])
  const layers = selectHeroMotion({ chickpeas: { ...productPhotoAssets.shiro, src: '/media/hero/chickpeas.png' } }, photos)
  assert.deepEqual(layers.map(({ key, kind }) => [key, kind]), [['chickpeas', 'ingredient']])
  assert.deepEqual(selectHeroMotion({}, []), [])
})

test('hero motion pauses offscreen, in hidden tabs, on reduced motion or explicit pause', () => {
  const enabled = { inView: true, documentVisible: true, reducedMotion: false, userPaused: false }
  assert.equal(shouldPlayHeroMotion(enabled), true)
  for (const patch of [{ inView: false }, { documentVisible: false }, { reducedMotion: true }, { userPaused: true }]) {
    assert.equal(shouldPlayHeroMotion({ ...enabled, ...patch }), false)
  }
})
