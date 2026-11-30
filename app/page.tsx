import { HomePage } from '@/components/home-page'
import { loadPublicCatalog } from '@/lib/cms/public-catalog'

export default async function Page() {
  return <HomePage catalog={await loadPublicCatalog()} />
}
