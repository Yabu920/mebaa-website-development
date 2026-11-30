// Run with Node 22+ from the repository root. Only fixed, reviewed Wikimedia JPEGs.
import { mkdir, writeFile, readFile, rename } from 'node:fs/promises'
import { editorialSources } from '../lib/editorial-sources.ts'
const dir = 'public/media/editorial'
await mkdir(dir, { recursive: true })
for (const item of editorialSources) {
  const response = await fetch(item.src, { redirect: 'follow', headers: { 'User-Agent': 'MEBAAWebsiteAssetCache/1.0 (editorial photography)' }, signal: AbortSignal.timeout(30000) })
  const finalUrl = new URL(response.url)
  if (finalUrl.protocol !== 'https:' || !['thumb.wikimedia.org', 'upload.wikimedia.org'].includes(finalUrl.hostname)) throw new Error(`Unexpected download host: ${item.id}`)
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/jpeg')) throw new Error(`Image download failed: ${item.id} (${response.status})`)
  const bytes = new Uint8Array(await response.arrayBuffer())
  if (bytes.length > 10_000_000 || bytes[0] !== 255 || bytes[1] !== 216) throw new Error(`Invalid JPEG: ${item.id}`)
  await writeFile(`${dir}/${item.id}.jpg.tmp`, bytes)
  await rename(`${dir}/${item.id}.jpg.tmp`, `${dir}/${item.id}.jpg`)
  console.log(`Cached ${item.id}: ${bytes.length} bytes`)
}
const config = 'lib/media.ts'
const text = await readFile(config, 'utf8')
if (!text.includes('const USE_LOCAL_EDITORIAL = false') && !text.includes('const USE_LOCAL_EDITORIAL = true')) throw new Error('Media cache configuration anchor missing')
await writeFile(config, text.replace('const USE_LOCAL_EDITORIAL = false', 'const USE_LOCAL_EDITORIAL = true'))
console.log('All eight images cached. Review files, run tests and commit local copies.')
