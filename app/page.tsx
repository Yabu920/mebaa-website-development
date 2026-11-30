import { HomePage } from '@/components/home-page'
import { loadPublicPage } from '@/lib/cms/public-pages'
import { loadPublicCatalog } from '@/lib/cms/public-catalog'

export default async function Page() {
  return <HomePage catalog={await loadPublicCatalog()} page={await loadPublicPage('home')} />
}
