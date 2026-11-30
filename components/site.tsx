'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { handleInquiryStorageEvent, readInquiryBasket } from '@/lib/inquiry-basket'
import { ArrowDownRight, ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, Flame, Globe2, Image as ImageIcon, Leaf, Menu, Mountain, Search, ShoppingBag, Sprout, Wheat, X } from 'lucide-react'
import { companyProfile } from '@/lib/content'
import { usePublicCatalog } from '@/components/catalog-context'
import { categoryHref, groupPublishedProducts, type CollectionCategoryId } from '@/lib/categories'
import { mediaAssets, isApprovedMedia, mediaForFailureLevel, type MediaAsset } from '@/lib/media'
import Image from 'next/image'

const qualityLinks = [
  { label: 'Processing & Packaging', href: '/processing-packaging', note: 'Processing and packaging information' },
  { label: 'Quality & Safety', href: '/quality', note: 'Product quality and safety information' },
  { label: 'Global Markets', href: '/global-markets', note: 'International markets and logistics' },
  { label: 'Partnership', href: '/partnership', note: 'Connect with MEBAA' },
]

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function BrandMark({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const [logoFailureLevel, setLogoFailureLevel] = useState(0)
  const logoAsset = mediaForFailureLevel(mediaAssets.branding, logoFailureLevel)
  return (
    <Link href="/" className={`brand ${compact ? 'brand-compact' : ''} ${className}`} aria-label="MEBAA home">
      {isApprovedMedia(logoAsset) ? <Image className="brand-logo-image" src={logoAsset.src} alt={logoAsset.alt} width={logoAsset.width} height={logoAsset.height} sizes="(max-width: 760px) 120px, 156px" onError={() => setLogoFailureLevel((level) => Math.min(level + 1, 2))} /> : <span className="brand-leaves" aria-hidden="true"><i /><i /><i /></span>}
      {!(isApprovedMedia(logoAsset) && logoAsset.includesWordmark) && <span className="brand-copy"><strong>MEBAA</strong><small>GENERAL TRADING PLC</small></span>}
      {!compact && <span className="brand-divider" aria-hidden="true" />}
      {!compact && <span className="brand-tagline">ETHIOPIAN<br />FOODS &amp; SPICES<br />EXPORTER</span>}
    </Link>
  )
}

type MenuState = { openMenu: string | null; setOpenMenu: (menu: string | null) => void }
type DropdownProps = MenuState & { pathname: string; mobile?: boolean }

const categoryIcons = { 'spice-blends': Flame, 'flours-pulses': Wheat, 'herbs-spices': Sprout }

function ProductMenuContent({ mobile, close }: { mobile: boolean; close: () => void }) {
  const publishedProducts=usePublicCatalog()
  const [selected, setSelected] = useState<CollectionCategoryId | null>(null)
  const panelId = useId()
  const groups = groupPublishedProducts(publishedProducts).filter((category) => category.products.length > 0)
  const active = groups.find((category) => category.id === selected)
  const productLinks = (group: (typeof groups)[number]) => (
    <div className="category-menu-products">
      {group.products.map((product) => <Link href={`/products/${product.slug}`} key={product.slug} onClick={close}>
        <span className="mega-product-dot" style={{ backgroundColor: product.color }} aria-hidden="true" />
        <span className="category-menu-copy"><b>{product.name}</b><small>{product.descriptor}</small></span><ArrowRight aria-hidden="true" />
      </Link>)}
      <Link className="category-view-all" href={categoryHref(group.id)} onClick={close}>View all in this category <ArrowUpRight aria-hidden="true" /></Link>
    </div>
  )
  return <div className="mega-menu product-mega">
    <div className="mega-heading"><span>THE COLLECTION</span><Link href="/products" onClick={close}>Browse all products <ArrowUpRight aria-hidden="true" /></Link></div>
    <div className="category-mega-layout">
      <div className="category-menu-list" aria-label="Product categories">
        {groups.map((group) => {
          const Icon = categoryIcons[group.id]
          const expanded = group.id === selected
          const targetId = mobile ? `${panelId}-${group.id}` : panelId
          return <div key={group.id} className="category-menu-group">
            <button type="button" className={`category-menu-button${expanded ? ' category-menu-active' : ''}`} aria-expanded={expanded} aria-controls={targetId} onClick={() => setSelected(expanded ? null : group.id)}>
              <Icon aria-hidden="true" /><span className="category-menu-copy"><b>{group.label}</b><small>{group.products.length} {group.products.length === 1 ? 'product' : 'products'}</small></span><ChevronRight className="category-menu-chevron" aria-hidden="true" />
            </button>
            {mobile && <div id={targetId} hidden={!expanded}>{expanded && productLinks(group)}</div>}
          </div>
        })}
      </div>
      {!mobile && <div className="category-menu-panel" id={panelId}>
        {active ? <><h3>{active.label}</h3>{productLinks(active)}</> : <div className="category-menu-intro"><h3>Explore by category</h3><p>Select a category to discover its products.</p></div>}
      </div>}
    </div>
  </div>
}

function ProductMenu({ pathname, mobile = false, openMenu, setOpenMenu }: DropdownProps) {
  const isOpen = openMenu === 'products'
  return (
    <details className={`nav-dropdown ${mobile ? 'mobile-submenu' : ''}`} open={isOpen}>
      <summary onClick={(event) => { event.preventDefault(); setOpenMenu(isOpen ? null : 'products') }} className={isActive(pathname, '/products') ? 'nav-active' : undefined} aria-current={isActive(pathname, '/products') ? 'page' : undefined} aria-expanded={isOpen} aria-label="Products categories">
        Products <ChevronDown aria-hidden="true" />
      </summary>
      {isOpen && <ProductMenuContent mobile={mobile} close={() => setOpenMenu(null)} />}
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
        {qualityLinks.map((item) => <Link href={item.href} key={item.href} onClick={() => setOpenMenu(null)}><span className="quality-menu-copy"><b>{item.label}</b><small>{item.note}</small></span><ArrowRight aria-hidden="true" /></Link>)}
      </div>
    </details>
  )
}

export function Header() {
  const publishedProducts=usePublicCatalog()
  const pathname = usePathname()
  const router = useRouter()
  const headerRef = useRef<HTMLElement>(null)
  const searchTriggerRef = useRef<HTMLButtonElement>(null)
  const mobileMenuTriggerRef = useRef<HTMLElement>(null)
  const searchPanelRef = useRef<HTMLDivElement>(null)
  const [activeResult, setActiveResult] = useState(0)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [inquiryCount, setInquiryCount] = useState(0)
  useEffect(() => { setOpenMenu(null); setMobileOpen(false); setSearchOpen(false) }, [pathname])
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return
      if (!headerRef.current?.contains(event.target)) { setOpenMenu(null); setMobileOpen(false) }
      if (!searchPanelRef.current?.contains(event.target) && !searchTriggerRef.current?.contains(event.target)) setSearchOpen(false)
    }
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const hadMobileMenu = mobileOpen
        const hadSearch = searchOpen
        setOpenMenu(null)
        setMobileOpen(false)
        setSearchOpen(false)
        if (hadSearch) searchTriggerRef.current?.focus()
        else if (hadMobileMenu) mobileMenuTriggerRef.current?.focus()
        else if (openMenu) headerRef.current?.querySelector<HTMLElement>('.desktop-nav .nav-dropdown[open] > summary')?.focus()
      }
    }
    const syncCount = () => setInquiryCount(readInquiryBasket(publishedProducts).length)
    const syncExternalStorage = (event: StorageEvent) => { if (handleInquiryStorageEvent(event,publishedProducts)) syncCount() }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', keydown)
    window.addEventListener('mebaa-basket-change', syncCount)
    window.addEventListener('storage', syncExternalStorage)
    syncCount()
    return () => { document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', keydown); window.removeEventListener('mebaa-basket-change', syncCount); window.removeEventListener('storage', syncExternalStorage) }
  }, [mobileOpen, searchOpen, openMenu,publishedProducts])
  const results = query.trim() ? publishedProducts.filter((product) => `${product.name} ${product.category} ${product.descriptor}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 5) : []
  const closeNavigation = () => { setMobileOpen(false); setOpenMenu(null) }
  return (
    <header className="site-header" ref={headerRef}>
      <BrandMark />
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/" className={isActive(pathname, '/') ? 'nav-active' : undefined} aria-current={isActive(pathname, '/') ? 'page' : undefined}>Home</Link>
        <ProductMenu pathname={pathname} openMenu={openMenu} setOpenMenu={(menu) => { setOpenMenu(menu); if (menu) setSearchOpen(false) }} />
        <Link href="/our-origins" className={isActive(pathname, '/our-origins') ? 'nav-active' : undefined} aria-current={isActive(pathname, '/our-origins') ? 'page' : undefined}>Our Origins</Link>
        <QualityMenu pathname={pathname} openMenu={openMenu} setOpenMenu={(menu) => { setOpenMenu(menu); if (menu) setSearchOpen(false) }} />
        <Link href="/about" className={isActive(pathname, '/about') ? 'nav-active' : undefined} aria-current={isActive(pathname, '/about') ? 'page' : undefined}>About Us</Link>
        <Link href="/journal" className={isActive(pathname, '/journal') ? 'nav-active' : undefined} aria-current={isActive(pathname, '/journal') ? 'page' : undefined}>Journal</Link>
        <Link href="/contact" className={isActive(pathname, '/contact') ? 'nav-active' : undefined} aria-current={isActive(pathname, '/contact') ? 'page' : undefined}>Contact</Link>
      </nav>
      <div className="header-actions"><button ref={searchTriggerRef} type="button" className="icon-link" aria-label="Search products" aria-expanded={searchOpen} aria-controls="header-product-search" onClick={() => { const nextOpen = !searchOpen; setSearchOpen(nextOpen); if (nextOpen) { setMobileOpen(false); setOpenMenu(null) } setQuery(''); setActiveResult(0) }}><Search /></button><Link href="/request-quote" className="icon-link inquiry-basket-link" aria-label={`Product inquiry basket, ${inquiryCount} items`}><ShoppingBag />{inquiryCount > 0 && <span className="inquiry-count">{inquiryCount}</span>}</Link><Link href="/request-quote" className="button button-rust header-quote">Request a Quote <ArrowRight /></Link></div>
      <details className="mobile-menu" open={mobileOpen}><summary ref={mobileMenuTriggerRef} aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={(event) => { event.preventDefault(); setMobileOpen(!mobileOpen); setOpenMenu(null); if (!mobileOpen) setSearchOpen(false) }}><Menu className="menu-open-icon" /><X className="menu-close-icon" /></summary><nav aria-label="Mobile navigation" onClick={(event) => { if (event.target instanceof Element && event.target.closest('a')) closeNavigation() }}>
        <Link href="/" className={isActive(pathname, '/') ? 'mobile-active' : undefined}>Home</Link><ProductMenu pathname={pathname} mobile openMenu={openMenu} setOpenMenu={(menu) => { setOpenMenu(menu); if (menu) setSearchOpen(false) }} /><Link href="/our-origins" className={isActive(pathname, '/our-origins') ? 'mobile-active' : undefined}>Our Origins</Link><QualityMenu pathname={pathname} mobile openMenu={openMenu} setOpenMenu={(menu) => { setOpenMenu(menu); if (menu) setSearchOpen(false) }} /><Link href="/about" className={isActive(pathname, '/about') ? 'mobile-active' : undefined}>About Us</Link><Link href="/journal" className={isActive(pathname, '/journal') ? 'mobile-active' : undefined}>Journal</Link><Link href="/contact" className={isActive(pathname, '/contact') ? 'mobile-active' : undefined}>Contact</Link><Link href="/products" onClick={closeNavigation}>Search products</Link><Link href="/request-quote" className="button button-rust">Request a Quote ({inquiryCount}) <ArrowRight /></Link>
      </nav></details>
      {searchOpen && <div className="header-search" id="header-product-search" ref={searchPanelRef} role="search"><label htmlFor="site-product-search">Search products</label><div><Search aria-hidden="true" /><input id="site-product-search" type="search" role="combobox" aria-autocomplete="list" aria-expanded={Boolean(query.trim())} autoComplete="off" autoFocus value={query} aria-controls="site-search-results" aria-activedescendant={results[activeResult] ? `search-result-${results[activeResult].slug}` : undefined} onChange={(event) => { setQuery(event.target.value); setActiveResult(0) }} onKeyDown={(event) => { if (event.nativeEvent.isComposing || event.keyCode === 229) return; if (event.key === 'ArrowDown' && results.length) { event.preventDefault(); setActiveResult((index) => (index + 1) % results.length) } else if (event.key === 'ArrowUp' && results.length) { event.preventDefault(); setActiveResult((index) => (index - 1 + results.length) % results.length) } else if (event.key === 'Enter') { event.preventDefault(); const product = results[activeResult]; if (product) { router.push(`/products/${product.slug}`); setSearchOpen(false); searchTriggerRef.current?.focus() } } }} placeholder="Try Berbere or spice blends" /><button type="button" aria-label="Close search" onClick={() => { setSearchOpen(false); searchTriggerRef.current?.focus() }}><X /></button></div>{query.trim() && <ul id="site-search-results" role="listbox" aria-label="Product search results">{results.length ? results.map((product, index) => <li role="presentation" key={product.slug}><Link id={`search-result-${product.slug}`} role="option" aria-selected={index === activeResult} tabIndex={-1} href={`/products/${product.slug}`} onClick={() => { setSearchOpen(false); searchTriggerRef.current?.focus() }}>{product.name}<small>{product.category} · {product.descriptor}</small></Link></li>) : <li className="search-empty">No products match “{query}”.</li>}</ul>}{query.trim() && <Link className="search-view-all" href={`/products?q=${encodeURIComponent(query.trim())}`} onClick={() => setSearchOpen(false)}>View all results <ArrowUpRight /></Link>}</div>}
    </header>
  )
}

export function Footer() {
  const publishedProducts=usePublicCatalog()
  // Only owner-provided, valid HTTPS profile links are rendered. No guessed accounts.
  const socialLinks = (companyProfile.social ?? []).filter((item) => {
    if (!item.label.trim()) return false
    try {
      const url = new URL(item.href)
      return url.protocol === 'https:' && !url.username && !url.password && !!url.hostname
    } catch {
      return false
    }
  })
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand-column"><BrandMark compact /><p>MEBAA General Trading PLC is an Ethiopian exporter of processed foods and spices, sharing authentic flavors with international buyers.</p><Link href="/partnership" className="footer-contact-link">Discuss a partnership <ArrowUpRight /></Link>
        {socialLinks.length > 0 && <div className="footer-social"><h2>Follow MEBAA</h2><div className="footer-social-links">{socialLinks.map((item) => <a href={item.href} key={item.href} target="_blank" rel="noopener noreferrer" aria-label={`MEBAA on ${item.label} (opens in a new tab)`}>{item.label}<ArrowUpRight aria-hidden="true" /></a>)}</div></div>}
      </div>
      <div className="footer-link-column"><h2>Quick links</h2><Link href="/about">About MEBAA</Link><Link href="/our-origins">Our Origins</Link><Link href="/journal">Journal</Link><Link href="/contact">Contact</Link></div>
      <div className="footer-link-column"><h2>Products</h2><Link href="/products">All products</Link>{groupPublishedProducts(publishedProducts).filter((category) => category.products.length > 0).map((category) => <Link key={category.id} href={categoryHref(category.id)}>{category.label}</Link>)}</div>
      <div className="footer-link-column"><h2>Export &amp; quality</h2><Link href="/processing-packaging">Processing &amp; Packaging</Link><Link href="/quality">Quality &amp; Food Safety</Link><Link href="/global-markets">Global Markets</Link><Link href="/partnership">Become a Partner</Link></div>
      {companyProfile.contact && (companyProfile.contact.email || companyProfile.contact.phone || companyProfile.contact.address) && <div className="footer-link-column footer-verified-links"><h2>Contact</h2>{companyProfile.contact.email && <a href={`mailto:${companyProfile.contact.email}`}>{companyProfile.contact.email}</a>}{companyProfile.contact.phone && <a href={`tel:${companyProfile.contact.phone}`}>{companyProfile.contact.phone}</a>}{companyProfile.contact.address && <p>{companyProfile.contact.address}</p>}</div>}
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} MEBAA General Trading PLC</span><span>Authentic Ethiopian foods &amp; spices</span><div><Link href="/privacy">Privacy notice</Link><Link href="/terms">Terms of use</Link><Link href="/photo-credits">Photo credits</Link></div></div>
  </footer>
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) { return <div className="eyebrow"><span />{children}</div> }
export function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) { return <Link className={`button ${light ? 'button-outline' : 'button-green'}`} href={href}>{children}<ArrowRight /></Link> }
export function PhotoPlaceholder({ label, className = '', asset }: { label: string; className?: string; asset?: MediaAsset }) {
  const [failureLevel, setFailureLevel] = useState(0)
  useEffect(() => { setFailureLevel(0) }, [asset?.src, asset?.fallback?.src])
  const displayedAsset = mediaForFailureLevel(asset, failureLevel)
  return <div className={`photo-placeholder ${className}`} role="img" aria-label={isApprovedMedia(displayedAsset) ? displayedAsset.alt : `Approved photography needed: ${label}`}>
    {isApprovedMedia(displayedAsset) ? <><Image src={displayedAsset.src} alt={displayedAsset.alt} fill unoptimized={displayedAsset.storageLocation === 'licensed-external'} referrerPolicy="no-referrer" sizes="(max-width: 760px) 94vw, 48vw" style={{ objectFit: 'cover', objectPosition: `${displayedAsset.focalPoint.x}% ${displayedAsset.focalPoint.y}%` }} onError={() => setFailureLevel((level) => Math.min(level + 1, 2))} /><small className="media-credit">{displayedAsset.editorialCreditId ? `Editorial photo · ${displayedAsset.ownershipOrCredit} · ${displayedAsset.license} · cropped for display · see Photo credits` : [displayedAsset.ownershipOrCredit, displayedAsset.license].filter(Boolean).join(' · ')}</small></> : <><ImageIcon className="placeholder-mark" aria-hidden="true" /><span>{label}</span><small>APPROVED PHOTOGRAPHY NEEDED</small></>}
  </div>
}
export function FeatureStrip() { return <div className="feature-strip"><div><span className="feature-icon"><Leaf aria-hidden="true" /></span><strong>Product Range</strong><small>Ethiopian foods &amp; spices</small></div><div><span className="feature-icon terracotta"><Mountain aria-hidden="true" /></span><strong>From Ethiopia</strong><small>Food traditions</small></div><div><span className="feature-icon"><Globe2 aria-hidden="true" /></span><strong>Buyer Inquiries</strong><small>Discuss market needs</small></div></div> }
export function TextileEdge() { return <div className="textile-edge" aria-hidden="true"><span /></div> }
export function RoundArrow() { return <span className="round-arrow" aria-hidden="true"><ArrowDownRight /></span> }
