import type { Metadata } from 'next'
import { editorialSources } from '@/lib/editorial-sources'
export const metadata: Metadata = { title: 'Photo credits' }
export default function PhotoCredits() {
  return <main className="section-wrap photo-credits-page"><h1>Photography credits</h1><p>These licensed editorial photographs illustrate food traditions, ingredients, packaging and international logistics. They do not depict MEBAA facilities, confirmed suppliers, shipments or products. Images may be resized and cropped for display; the original photographs remain under their stated licenses.</p><div className="photo-credits-list">{editorialSources.map((item) => <article key={item.id} id={item.id}><h2>{item.title}</h2><p>Photograph by {item.author} · <a href={item.licenseUrl} rel="noreferrer">{item.license}</a></p><p>{item.alt}</p><a href={item.source} rel="noreferrer">Original photograph and license details</a></article>)}</div></main>
}
