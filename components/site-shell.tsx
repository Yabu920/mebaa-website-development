'use client'

import { usePathname } from 'next/navigation'
import { Footer, Header } from '@/components/site'
import { PageMotion } from '@/components/page-motion'

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  if (pathname.startsWith('/admin')) return <div id="main">{children}</div>
  return <><div className="site-frame"><Header /><div id="main">{children}</div></div><Footer /><PageMotion /></>
}
