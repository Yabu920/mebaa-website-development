import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { SiteShell } from '@/components/site-shell'
import { isApprovedMedia, mediaAssets } from '@/lib/media'
import './globals.css'

const shareAsset = [mediaAssets['hero-bowl'], mediaAssets.branding].find(isApprovedMedia)

export const metadata: Metadata = {
  title: { default: 'MEBAA | Ethiopian Foods & Spices', template: '%s | MEBAA' },
  description: 'MEBAA General Trading PLC brings authentic Ethiopian processed foods and spices to international markets.',
  keywords: ['Ethiopian foods', 'Ethiopian spices', 'Berbere', 'Shiro', 'MEBAA'],
  openGraph: {
    title: 'MEBAA | Ethiopian Foods & Spices',
    description: 'The taste of Ethiopia, crafted for the world.',
    type: 'website',
    images: shareAsset ? [{ url: shareAsset.src, width: shareAsset.width, height: shareAsset.height, alt: shareAsset.alt }] : undefined,
  },
  twitter: { card: 'summary_large_image', images: shareAsset ? [{ url: shareAsset.src, alt: shareAsset.alt }] : undefined },
  icons: { icon: isApprovedMedia(mediaAssets.favicon) ? mediaAssets.favicon.src : '/icon.svg', apple: isApprovedMedia(mediaAssets.favicon) ? mediaAssets.favicon.src : '/apple-icon.png' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#ffffff', userScalable: true }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body className="antialiased"><a className="skip-link" href="#main">Skip to content</a><SiteShell>{children}</SiteShell>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
