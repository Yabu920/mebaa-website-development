import { ArrowLink, SectionEyebrow } from '@/components/site'

export default function NotFoundPage() {
  return <main className="not-found section-wrap"><SectionEyebrow>PAGE NOT FOUND</SectionEyebrow><h1>This page is <em>not here.</em></h1><p>The address may have changed. Explore the collection or return to the homepage.</p><ArrowLink href="/">Back to home</ArrowLink></main>
}
