'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { readInquiryBasket } from '@/lib/inquiry-basket'
import { ArrowDownRight, ArrowRight, ArrowUpRight, ChevronDown, Globe2, Image as ImageIcon, Leaf, Menu, Mountain, Search, ShoppingBag, X } from 'lucide-react'
import { companyProfile, products } from '@/lib/content'

const qualityLinks = [
  { label: 'Processing & Packaging', href: '/processing-packaging', note: 'How we prepare for export conversations' },
  { label: 'Quality & Safety', href: '/quality', note: 'Discuss current product requirements' },
  { label: 'Global Markets', href: '/global-markets', note: 'Explore buyer and market inquiries' },
  { label: 'Partnership', href: '/partnership', note: 'Start a business conversation' },
]

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function BrandMark({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  return (
    <Link href="/" className={`brand ${compact ? 'brand-compact' : ''} ${className}`} aria-label="MEBAA home">
      <span className="brand-leaves" aria-hidden="true"><i /><i /><i /></span>
      <span className="brand-copy"><strong>MEBAA</strong><small>GENERAL TRADING PLC</small></span>
      {!compact && <span className="brand-divider" aria-hidden="true" />}
      {!compact && <span className="brand-tagline">ETHIOPIAN<br />FOODS &amp; SPICES<br />EXPORTER</span>}
    </Link>
  )
}

type MenuState = { openMenu: string | null; setOpenMenu: (menu: string | null) => void }
type DropdownProps = MenuState & { pathname: string; mobile?: boolean }

function ProductMenu({ pathname, mobile = false, openMenu, setOpenMenu }: DropdownProps) {
  const isOpen = openMenu === 'products'
  return (
    <details className={`nav-dropdown ${mobile ? 'mobile-submenu' : ''}`} open={isOpen}>
      <summary onClick={(event) => { event.preventDefault(); setOpenMenu(isOpen ? null : 'products') }} className={isActive(pathname, '/products') ? 'nav-active' : undefined} aria-current={isActive(pathname, '/products') ? 'page' : undefined} aria-expanded={isOpen} aria-label="Open product categories">
        Products <ChevronDown aria-hidden="true" />
      </summary>
      <div className="mega-menu product-mega">
        <div className="mega-heading"><span>THE COLLECTION</span><Link href="/products" onClick={() => setOpenMenu(null)}>Browse all products <ArrowUpRight /></Link></div>
        <div className="mega-product-grid">
          {products.map((product) => <Link href={`/products/${product.slug}`} key={product.slug} onClick={() => setOpenMenu(null)}><span className="mega-product-dot" style={{ backgroundColor: product.color }} /><span><b>{product.name}</b><small>{product.category}</small></span><ArrowRight /></Link>)}
        </div>
      </div>
    </details>
  )
}

function QualityMenu({ pathname, mobile = false, openMenu, setOpenMenu }: DropdownProps) {
  const active = qualityLinks.some((item) => isActive(pathname, item.href))
  const isOpen = openMenu === 'quality'
  return (
    <details className={`nav-dropdown ${mobile ? 'mobile-submenu' : ''}`} open={isOpen}>
      <summary onClick={(event) => { event.preventDefault(); setOpenMenu(isOpen ? null : 'quality') }} className={active ? 'nav-active' : undefined} aria-current={active ? 'page' : undefined} aria-expanded={isOpen}>Quality &amp; Export <ChevronDown aria-hidden="true" /></summary>
      <div className="mega-menu quality-mega">
        <span className="mega-kicker">FROM PREPARATION TO PARTNERSHIP</span>
        {qualityLinks.map((item) => <Link href={item.href} key={item.href} onClick={() => setOpenMenu(null)}><b>{item.label}</b><small>{item.note}</small><ArrowRight /></Link>)}
      </div>
    </details>
  )
}

export function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const headerRef = useRef<HTMLElement>(null)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [inquiryCount, setInquiryCount] = useState(0)
  useEffect(() => { setOpenMenu(null); setMobileOpen(false); setSearchOpen(false) }, [pathname])
  useEffect(() => {
    const dismiss = (event: PointerEvent) => { if (event.target instanceof Node && !headerRef.current?.contains(event.target)) { setOpenMenu(null); setMobileOpen(false) } }
    const keydown = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpenMenu(null); setMobileOpen(false); setSearchOpen(false) } }
    const syncCount = () => setInquiryCount(readInquiryBasket().length)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', keydown)
    window.addEventListener('mebaa-basket-change', syncCount)
    window.addEventListener('storage', syncCount)
    syncCount()
    return () => { document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', keydown); window.removeEventListener('mebaa-basket-change', syncCount); window.removeEventListener('storage', syncCount) }
  }, [])
  const results = query.trim() ? products.filter((product) => `${product.name} ${product.category} ${product.descriptor}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 5) : []
  const closeNavigation = () => { setMobileOpen(false); setOpenMenu(null) }
  return (
    <header className="site-header" ref={headerRef}>
      <BrandMark />
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/" className={isActive(pathname, '/') ? 'nav-active' : undefined} aria-current={isActive(pathname, '/') ? 'page' : undefined}>Home</Link>
        <ProductMenu pathname={pathname} openMenu={openMenu} setOpenMenu={setOpenMenu} />
        <Link href="/our-origins" className={isActive(pathname, '/our-origins') ? 'nav-active' : undefined} aria-current={isActive(pathname, '/our-origins') ? 'page' : undefined}>Our Origins</Link>
        <QualityMenu pathname={pathname} openMenu={openMenu} setOpenMenu={setOpenMenu} />
        <Link href="/about" className={isActive(pathname, '/about') ? 'nav-active' : undefined} aria-current={isActive(pathname, '/about') ? 'page' : undefined}>About Us</Link>
        <Link href="/journal" className={isActive(pathname, '/journal') ? 'nav-active' : undefined} aria-current={isActive(pathname, '/journal') ? 'page' : undefined}>Journal</Link>
        <Link href="/contact" className={isActive(pathname, '/contact') ? 'nav-active' : undefined} aria-current={isActive(pathname, '/contact') ? 'page' : undefined}>Contact</Link>
      </nav>
      <div className="header-actions"><button type="button" className="icon-link" aria-label="Search products" aria-expanded={searchOpen} onClick={() => { setSearchOpen(!searchOpen); setQuery('') }}><Search /></button><Link href="/request-quote" className="icon-link inquiry-basket-link" aria-label={`Product inquiry basket, ${inquiryCount} items`}><ShoppingBag />{inquiryCount > 0 && <span className="inquiry-count">{inquiryCount}</span>}</Link><Link href="/request-quote" className="button button-rust header-quote">Request a Quote <ArrowRight /></Link></div>
      <details className="mobile-menu" open={mobileOpen}><summary aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={(event) => { event.preventDefault(); setMobileOpen(!mobileOpen); setOpenMenu(null) }}><Menu className="menu-open-icon" /><X className="menu-close-icon" /></summary><nav aria-label="Mobile navigation" onClick={(event) => { if ((event.target as HTMLElement).closest('a')) closeNavigation() }}>
        <Link href="/" className={isActive(pathname, '/') ? 'mobile-active' : undefined}>Home</Link><ProductMenu pathname={pathname} mobile openMenu={openMenu} setOpenMenu={setOpenMenu} /><Link href="/our-origins" className={isActive(pathname, '/our-origins') ? 'mobile-active' : undefined}>Our Origins</Link><QualityMenu pathname={pathname} mobile openMenu={openMenu} setOpenMenu={setOpenMenu} /><Link href="/about" className={isActive(pathname, '/about') ? 'mobile-active' : undefined}>About Us</Link><Link href="/journal" className={isActive(pathname, '/journal') ? 'mobile-active' : undefined}>Journal</Link><Link href="/contact" className={isActive(pathname, '/contact') ? 'mobile-active' : undefined}>Contact</Link><Link href="/products" onClick={closeNavigation}>Search products</Link><Link href="/request-quote" className="button button-rust">Request a Quote ({inquiryCount}) <ArrowRight /></Link>
      </nav></details>
      {searchOpen && <div className="header-search" role="search"><label htmlFor="site-product-search">Search products</label><div><Search aria-hidden="true" /><input id="site-product-search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.nativeEvent.isComposing || event.keyCode === 229) return; if (event.key === 'Enter' && results[0]) { router.push(`/products/${results[0].slug}`); setSearchOpen(false) } }} placeholder="Try Berbere or spice blends" /><button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}><X /></button></div>{query.trim() && <ul>{results.length ? results.map((product) => <li key={product.slug}><Link href={`/products/${product.slug}`} onClick={() => setSearchOpen(false)}>{product.name}<small>{product.category} · {product.descriptor}</small></Link></li>) : <li className="search-empty">No products match “{query}”.</li>}</ul>}</div>}
    </header>
  )
}

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand-column"><BrandMark compact /><p>MEBAA General Trading PLC is an Ethiopian exporter of processed foods and spices, sharing authentic flavors with international buyers.</p><Link href="/partnership" className="footer-contact-link">Discuss a partnership <ArrowUpRight /></Link></div>
      <div className="footer-link-column"><h2>Quick links</h2><Link href="/about">About MEBAA</Link><Link href="/our-origins">Our Origins</Link><Link href="/journal">Journal</Link><Link href="/contact">Contact</Link></div>
      <div className="footer-link-column"><h2>Products</h2><Link href="/products">All products</Link><Link href="/products#spice-blends">Spice blends</Link><Link href="/products#flours-pulses">Flours &amp; pulses</Link><Link href="/products#herbs-spices">Herbs &amp; spices</Link></div>
      <div className="footer-link-column"><h2>Export &amp; quality</h2><Link href="/processing-packaging">Processing &amp; Packaging</Link><Link href="/quality">Quality &amp; Food Safety</Link><Link href="/global-markets">Global Markets</Link><Link href="/partnership">Become a Partner</Link></div>
      {(companyProfile.contact || companyProfile.social?.length) && <div className="footer-link-column footer-verified-links">{companyProfile.contact && <><h2>Contact</h2>{companyProfile.contact.email && <a href={`mailto:${companyProfile.contact.email}`}>{companyProfile.contact.email}</a>}{companyProfile.contact.phone && <a href={`tel:${companyProfile.contact.phone}`}>{companyProfile.contact.phone}</a>}{companyProfile.contact.address && <p>{companyProfile.contact.address}</p>}</>}{companyProfile.social?.length ? <><h2>Follow MEBAA</h2>{companyProfile.social.map((item) => <a href={item.href} key={item.label} target="_blank" rel="noreferrer">{item.label}</a>)}</> : null}</div>}
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} MEBAA General Trading PLC</span><span>Authentic Ethiopian foods &amp; spices</span><div><Link href="/privacy">Privacy notice</Link><Link href="/terms">Terms of use</Link></div></div>
  </footer>
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) { return <div className="eyebrow"><span />{children}</div> }
export function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) { return <Link className={`button ${light ? 'button-outline' : 'button-green'}`} href={href}>{children}<ArrowRight /></Link> }
export function PhotoPlaceholder({ label, className = '' }: { label: string; className?: string }) { return <div className={`photo-placeholder ${className}`} role="img" aria-label={`Replaceable photography placeholder: ${label}`}><ImageIcon className="placeholder-mark" aria-hidden="true" /><span>{label}</span><small>PHOTOGRAPHY TO BE PROVIDED</small></div> }
export function FeatureStrip() { return <div className="feature-strip"><div><span className="feature-icon"><Leaf aria-hidden="true" /></span><strong>Product Range</strong><small>Ethiopian foods &amp; spices</small></div><div><span className="feature-icon terracotta"><Mountain aria-hidden="true" /></span><strong>From Ethiopia</strong><small>Food traditions</small></div><div><span className="feature-icon"><Globe2 aria-hidden="true" /></span><strong>Buyer Inquiries</strong><small>Discuss market needs</small></div></div> }
export function TextileEdge() { return <div className="textile-edge" aria-hidden="true"><span /></div> }
export function RoundArrow() { return <span className="round-arrow" aria-hidden="true"><ArrowDownRight /></span> }
