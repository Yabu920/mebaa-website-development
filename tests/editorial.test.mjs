import assert from 'node:assert/strict'
import test from 'node:test'
import { editorialSources } from '../lib/editorial-sources.ts'
import { editorialAssets, journalAssets, isApprovedMedia, mediaForFailureLevel } from '../lib/media.ts'
test('all public editorial and journal slots use approved sourced photography with fallbacks', () => {
  for (const asset of [...Object.values(editorialAssets), ...Object.values(journalAssets)]) {
    assert.ok(isApprovedMedia(asset))
    assert.ok(editorialSources.some((source) => source.id === asset.editorialCreditId && source.source === asset.source))
    assert.ok(isApprovedMedia(mediaForFailureLevel(asset, 1)))
  }
})
test('arbitrary remote media cannot bypass the editorial allowlist', () => {
  const asset = editorialAssets.origins
  assert.equal(isApprovedMedia({ ...asset, storageLocation: 'licensed-external', src: 'https://thumb.wikimedia.org/unreviewed.jpg' }), false)
  assert.equal(isApprovedMedia({ ...asset, storageLocation: 'licensed-external', src: 'https://example.com/image.jpg' }), false)
})
