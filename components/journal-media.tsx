import { PhotoPlaceholder } from '@/components/site'
import { getJournalAsset } from '@/lib/media'

export function JournalMedia({ slug, className }: { slug: string; className: string }) {
  return <PhotoPlaceholder label="Approved journal photography needed" className={className} asset={getJournalAsset(slug)} />
}
