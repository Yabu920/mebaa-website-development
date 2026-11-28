import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { SiteShell } from '@/components/site-shell'
import { mediaAssets } from '@/lib/media'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'MEBAA | Ethiopian Foods & Spices', template: '%s | MEBAA' },
  description: 'MEBAA General Trading PLC brings authentic Ethiopian processed foods and spices to international markets.',
  generator: 'v0.app',
  keywords: ['Ethiopian foods', 'Ethiopian spices', 'Berbere', 'Shiro', 'MEBAA'],
  openGraph: { title: 'MEBAA | Ethiopian Foods & Spices', description: 'The taste of Ethiopia, crafted for the world.', type: 'website' },
  icons: { icon: mediaAssets.favicon?.src ?? '/icon.svg', apple: mediaAssets.favicon?.src ?? '/apple-icon.png' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#f8f1e6', userScalable: true }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body className="antialiased"><a className="skip-link" href="#main">Skip to content</a><SiteShell>{children}</SiteShell>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
