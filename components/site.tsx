import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ArrowUpRight, ChevronDown, Globe2, Image as ImageIcon, Leaf, Menu, Mountain, Search, ShoppingBag } from 'lucide-react'

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Our Origins', href: '/our-origins' },
  { label: 'Quality & Export', href: '/quality' },
  { label: 'About Us', href: '/about' },
]

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className={`brand ${compact ? 'brand-compact' : ''}`} aria-label="MEBAA home">
      <span className="brand-leaves" aria-hidden="true"><i /><i /><i /></span>
      <span className="brand-copy"><strong>MEBAA</strong><small>GENERAL TRADING PLC</small></span>
      {!compact && <span className="brand-divider" aria-hidden="true" />}
      {!compact && <span className="brand-tagline">ETHIOPIAN<br />FOODS &amp; SPICES<br />EXPORTER</span>}
    </Link>
  )
}

export function Header() {
  return (
    <header className="site-header">
      <BrandMark />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item, index) => <Link key={item.href} href={item.href} className={index === 0 ? 'nav-active' : ''}>{item.label}{item.label === 'Products' && <ChevronDown className="nav-caret" aria-hidden="true" />}</Link>)}
      </nav>
      <div className="header-actions"><Link href="/products" className="icon-link" aria-label="Search products"><Search /></Link><Link href="/request-quote" className="icon-link" aria-label="Open inquiry list"><ShoppingBag /></Link><Link href="/request-quote" className="button button-rust header-quote">Request a Quote <ArrowRight /></Link></div>
      <details className="mobile-menu"><summary aria-label="Open navigation"><Menu /></summary><nav aria-label="Mobile navigation">{navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}<Link href="/request-quote">Request a Quote</Link></nav></details>
    </header>
  )
}

export function Footer() {
  return <footer className="site-footer"><div className="footer-top"><BrandMark compact /><p>Authentic Ethiopian foods and spices,<br />carefully prepared for the world.</p><Link href="/request-quote" className="button button-green">Start a conversation <ArrowUpRight /></Link></div><div className="footer-bottom"><span>© MEBAA General Trading PLC</span><span>Ethiopian foods &amp; spices exporter</span><Link href="/contact">Contact <ArrowRight /></Link></div></footer>
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) { return <div className="eyebrow"><span />{children}</div> }
export function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) { return <Link className={`button ${light ? 'button-outline' : 'button-green'}`} href={href}>{children}<ArrowRight /></Link> }
export function PhotoPlaceholder({ label, className = '' }: { label: string; className?: string }) { return <div className={`photo-placeholder ${className}`} role="img" aria-label={`Replaceable photography placeholder: ${label}`}><ImageIcon className="placeholder-mark" aria-hidden="true" /><span>{label}</span><small>PHOTOGRAPHY TO BE PROVIDED</small></div> }
export function FeatureStrip() { return <div className="feature-strip"><div><span className="feature-icon"><Leaf aria-hidden="true" /></span><strong>Premium Quality</strong><small>Carefully processed</small></div><div><span className="feature-icon terracotta"><Mountain aria-hidden="true" /></span><strong>From Ethiopia</strong><small>Authentic origins</small></div><div><span className="feature-icon"><Globe2 aria-hidden="true" /></span><strong>To Global Markets</strong><small>Export-ready supply</small></div></div> }
export function TextileEdge() { return <div className="textile-edge" aria-hidden="true"><span /></div> }
export function RoundArrow() { return <span className="round-arrow" aria-hidden="true"><ArrowDownRight /></span> }
