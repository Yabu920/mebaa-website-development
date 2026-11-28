import Link from 'next/link'
import { Suspense } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight, Check, ChevronRight, ClipboardList, Globe2, Layers3, PackageCheck, ShieldCheck, Leaf } from 'lucide-react'
import { ArrowLink, BrandMark, PhotoPlaceholder, SectionEyebrow } from '@/components/site'
import { ProductVisual } from '@/components/product-visual'
import { ProductGallery } from '@/components/product-gallery'
import { AddToInquiry } from '@/components/add-to-inquiry'
import { ProductInquiry } from '@/components/product-inquiry'
import { ProductCatalog } from '@/components/product-catalog'
import { products, articles } from '@/lib/content'
import { AboutPage, ContactPage, GlobalMarketsPage, LegalPage, OriginsPage, PartnershipPage, ProcessingPage, QualityPage } from '@/components/editorial-pages'

type Props = { params: Promise<{ segments: string[] }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { segments } = await params
  if (segments[0] === 'products' && segments[1]) {
    const product = products.find((item) => item.slug === segments[1])
    if (product) return { title: product.seo?.title ?? `${product.name} | Ethiopian Foods & Spices`, description: product.seo?.description ?? product.descriptor, keywords: product.seo?.keywords }
  }
  if (segments[0] === 'journal' && segments[1]) {
    const article = articles.find((item) => item.slug === segments[1])
    if (article) return { title: article.title, description: article.description }
  }
  return {}
}


function ProductDetail({ slug }: { slug: string }) {
  const product = products.find((item) => item.slug === slug)
  if (!product) return notFound()
  const index = products.indexOf(product)
  const related = products.filter((item) => item.slug !== slug).sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category) || Number(b.descriptor.toLowerCase().includes(product.name.toLowerCase())) - Number(a.descriptor.toLowerCase().includes(product.name.toLowerCase()))).slice(0, 4)
  return <main className="detail-page section-wrap"><div className="breadcrumbs"><Link href="/products">Products</Link><ChevronRight aria-hidden="true" /><span>{product.name}</span></div><div className="detail-layout"><ProductGallery color={product.color} number={(index % 4) + 1} name={product.name} images={product.images} /><div className="detail-copy"><SectionEyebrow>{product.category}</SectionEyebrow><h1>{product.name}</h1><p className="detail-lede">{product.descriptor}</p><p>{product.note}</p><div className="detail-information"><h2>About this product</h2><p>Product details, current availability, specifications, and packaging options are confirmed directly for each buyer inquiry.</p></div><div className="detail-callout"><PackageCheck /><span><b>Need current product information?</b><small>Share your destination market and preferred format.</small></span></div><AddToInquiry slug={product.slug} name={product.name} /><Link className="text-link" href="/request-quote">Review inquiry basket <ArrowUpRight /></Link></div></div>{(product.specifications?.length || product.packaging?.length || product.faqs?.length || product.documents?.length || product.verifiedCertifications?.length) && <section className="detail-resources" aria-label="Product resources">{product.specifications?.length ? <div><SectionEyebrow>SPECIFICATIONS</SectionEyebrow><dl>{product.specifications.map((specification) => <div key={specification.label}><dt>{specification.label}</dt><dd>{specification.value}</dd></div>)}</dl></div> : null}{product.packaging?.length ? <div><SectionEyebrow>PACKAGING</SectionEyebrow><ul>{product.packaging.map((option) => <li key={option}>{option}</li>)}</ul></div> : null}{product.verifiedCertifications?.length ? <div><SectionEyebrow>VERIFIED CERTIFICATIONS</SectionEyebrow>{product.verifiedCertifications.map((certification) => <p key={certification.name}>{certification.name}{certification.issuer ? ` · ${certification.issuer}` : ''}{certification.scope ? ` · ${certification.scope}` : ''}{certification.documentHref && <> · <a href={certification.documentHref}>View document</a></>}</p>)}</div> : null}{product.documents?.length ? <div><SectionEyebrow>DOCUMENTS</SectionEyebrow>{product.documents.map((document) => <p key={document.label}>{document.href && document.status === 'available' ? <a href={document.href}>{document.label}</a> : `${document.label} — request current copy`}</p>)}</div> : null}{product.faqs?.length ? <div><SectionEyebrow>PRODUCT QUESTIONS</SectionEyebrow>{product.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div> : null}</section>}<section className="related-products"><SectionEyebrow>EXPLORE MORE</SectionEyebrow><h2>From our <em>collection</em></h2><div className="product-grid">{related.map((item) => <Link href={`/products/${item.slug}`} className="product-card" key={item.slug}><ProductVisual color={item.color} number={(products.indexOf(item) % 4) + 1} variant="related" label={`${item.name} product illustration`} /><div className="product-card-meta"><div><span className="product-category">{item.category}</span><h3>{item.name}</h3></div><span className="product-add"><ArrowUpRight /></span></div></Link>)}</div></section></main>
}

const articleSections: Record<string, Array<{ heading: string; paragraphs: string[] }>> = {
  'ethiopian-spices': [
    { heading: 'A pantry shaped by tradition', paragraphs: ['Ethiopian cooking is known for layered aromas and the considered use of spices. Familiar ingredients carry different roles across recipes and households, making the pantry an important part of food culture.', 'Berbere and mitmita are among the spice blends included in MEBAA’s product collection. Each has a distinct character, and buyers can request current product information directly.'] },
    { heading: 'Flavor, context, and care', paragraphs: ['A spice is more than a flavor note: it can connect a dish to shared customs and memories. Presenting these ingredients to new audiences works best when product details stay clear and the cultural context is treated with respect.', 'For wholesale inquiries, include your destination market, preferred format, and the products you would like to discuss.'] },
  ],
  'farm-to-global-markets': [
    { heading: 'A considered route to market', paragraphs: ['Bringing food products to international buyers involves more than choosing an ingredient. Product information, buyer requirements, packaging questions, and destination-market rules all shape the conversation.', 'MEBAA is an Ethiopian exporter of processed foods and spices. Current market coverage, product availability, and documentation should be confirmed directly for each inquiry.'] },
    { heading: 'Start with the buyer brief', paragraphs: ['A useful first inquiry names the products of interest, approximate volume, destination market, and any known labeling or documentation needs.', 'That detail helps make follow-up more relevant without making assumptions about specifications or export commitments.'] },
  ],
  'versatility-of-shiro': [
    { heading: 'A familiar Ethiopian staple', paragraphs: ['Shiro is a well-known Ethiopian food made from ground pulses and enjoyed in a range of home and restaurant settings. Its place in the pantry speaks to the versatility of pulse-based ingredients.', 'MEBAA lists Shiro in its product collection. Ingredient details and preparation information should be confirmed from current product documentation.'] },
    { heading: 'From pantry to table', paragraphs: ['For a home cook, Shiro can be prepared as a savory stew and served as part of a shared meal. Recipes vary, and individual preferences shape the final texture and seasoning.', 'For product or wholesale questions, contact MEBAA with your destination market and the details you need.'] },
  ],
}

function ArticlePage({ slug }: { slug: string }) {
  const article = articles.find((item) => item.slug === slug)
  if (!article) return notFound()
  const sections = articleSections[slug]
  return <main className="article-page section-wrap"><div className="breadcrumbs"><Link href="/journal">Journal</Link><ChevronRight aria-hidden="true" /><span>{article.title}</span></div><div className="article-heading"><SectionEyebrow>{article.category}</SectionEyebrow><h1>{article.title}</h1><p className="article-intro">{article.description}</p></div><PhotoPlaceholder label={`Replaceable editorial image for ${article.category.toLowerCase()}`} className="article-cover" /><div className="article-reading-layout"><aside className="article-aside"><span>IN THIS STORY</span>{sections.map((section, index) => <a href={`#story-${index + 1}`} key={section.heading}>{section.heading}</a>)}<Link href="/products">Explore products <ArrowUpRight /></Link></aside><div className="article-body">{sections.map((section, index) => <section id={`story-${index + 1}`} key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}<Link href="/contact" className="text-link">Discuss a product inquiry <ArrowRight /></Link></div></div><section className="article-related"><SectionEyebrow>MORE FROM THE JOURNAL</SectionEyebrow><div className="journal-cards">{articles.filter((item) => item.slug !== slug).slice(0, 2).map((item, index) => <Link key={item.slug} href={`/journal/${item.slug}`} className="journal-card"><div className={`journal-art journal-art-${index + 1}`} aria-hidden="true"><span>REPLACEABLE IMAGE</span></div><span className="product-category">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><span className="read-more">Read story <ArrowRight /></span></Link>)}</div></section></main>
}

function JournalIndex() {
  return <main className="journal-index section-wrap"><section className="journal-lead"><div><SectionEyebrow>THE MEBAA JOURNAL</SectionEyebrow><h1>Food, culture<br />&amp; <em>connection.</em></h1><p>Notes on Ethiopian ingredients, culinary traditions, and the conversations that bring products to new markets.</p></div><PhotoPlaceholder label="Ethiopian food culture editorial photography" className="journal-hero-art" /></section><section className="journal-featured"><SectionEyebrow>STORIES &amp; INSIGHTS</SectionEyebrow><div className="journal-cards journal-list">{articles.map((article, index) => <Link key={article.slug} href={`/journal/${article.slug}`} className="journal-card"><div className={`journal-art journal-art-${index + 1}`} aria-hidden="true"><span>REPLACEABLE IMAGE</span></div><span className="product-category">{article.category}</span><h2>{article.title}</h2><p>{article.description}</p><span className="read-more">Read story <ArrowRight /></span></Link>)}</div></section><section className="journal-cta"><div><SectionEyebrow>FROM STORY TO PRODUCT</SectionEyebrow><h2>Explore the flavors<br /><em>behind the stories.</em></h2></div><ArrowLink href="/products">Discover products</ArrowLink></section></main>
}

function AdminPage() {
  const modules = [ ['Page Builder', 'Edit page content and sections', Layers3], ['Products', 'Review the product catalog', PackageCheck], ['Media Library', 'Organize approved media assets', Globe2], ['Inquiries & Quotes', 'Inquiry workflow preview', ClipboardList], ['Journal', 'Manage editorial content', Check], ['Appearance', 'Review global visual settings', Leaf] ] as const
  const navigation = [ ['Dashboard', '/admin'], ['Page Builder', '/admin'], ['Products', '/admin'], ['Media Library', '/admin'], ['Inquiries & Quotes', '/admin'], ['Content & Journal', '/admin'], ['Appearance', '/admin'], ['Access setup', '/admin/login'] ]
  return <main className="admin-page"><aside className="admin-sidebar"><BrandMark compact /><strong>PREVIEW CONTROL CENTER</strong><nav aria-label="Admin modules">{navigation.map(([label, href], index) => <Link className={index === 0 ? 'admin-active' : ''} href={href} key={label}><span aria-hidden="true">{['◈', '▧', '◉', '▣', '✉', '▤', '◐', '♙'][index]}</span>{label}</Link>)}</nav><Link href="/" className="admin-back-link">← Back to website</Link></aside><div className="admin-main"><div className="admin-topline"><span>Dashboard / Overview</span><span>Preview workspace <i /></span></div><SectionEyebrow>MEBAA CONTROL CENTER</SectionEyebrow><h1>Dashboard</h1><p>Organize the future content workflow. No live records are connected.</p><div className="admin-mode-banner"><ShieldCheck /><span><b>Preview mode only</b><small>Authentication and a content backend are not configured. This dashboard is a design concept, not an active admin system.</small></span><Link href="/admin/login">Access design <ArrowUpRight /></Link></div><div className="admin-modules">{modules.map(([title, caption, Icon]) => <Link href="/admin" key={title}><Icon /><b>{title}</b><small>{caption}</small><ArrowUpRight className="admin-module-arrow" /></Link>)}</div><div className="admin-note"><ShieldCheck /><span><b>Before production use</b><small>Connect secure authentication, permissions, and a backend before entering company data or enabling editorial changes.</small></span></div></div><aside className="admin-preview"><div className="preview-label">HOMEPAGE PREVIEW · DRAFT</div><PhotoPlaceholder label="Replaceable homepage preview" /><Link href="/" className="button button-green">Open homepage <ArrowRight /></Link><Link href="/admin/login" className="admin-login-link">View login design <ArrowUpRight /></Link></aside></main>
}

function AdminLogin() {
  return <main className="admin-login-page"><BrandMark compact className="admin-login-brand" /><div className="admin-login-card"><div className="admin-login-symbol"><ShieldCheck /></div><SectionEyebrow>MEBAA CONTROL CENTER</SectionEyebrow><h1>Admin sign in</h1><p>Access is not enabled in this preview. This screen is a visual design only.</p><label>Email address<input type="email" placeholder="name@company.com" disabled /></label><label>Password<input type="password" placeholder="Enter password" disabled /></label><button className="button button-green" type="button" disabled>Sign in <ArrowRight /></button><div className="admin-login-warning"><ShieldCheck /><span><b>Authentication is not configured</b><small>No credentials are accepted or stored. Secure authentication must be implemented before use.</small></span></div><Link href="/" className="admin-login-back">Return to public website</Link></div><span className="admin-login-footnote">MEBAA GENERAL TRADING PLC · ADMIN PREVIEW</span></main>
}

function NotFound() {
  return <main className="not-found section-wrap"><SectionEyebrow>PAGE NOT FOUND</SectionEyebrow><h1>This page is <em>not here.</em></h1><p>The address may have changed. Explore the collection or return to the homepage.</p><ArrowLink href="/">Back to home</ArrowLink></main>
}

export default async function RoutePage({ params }: Props) {
  const { segments } = await params
  const [section, slug] = segments
  if (!section) return notFound()

  if (section === 'products') {
    if (!slug && segments.length === 1) return <main className="catalog-page section-wrap"><SectionEyebrow>OUR PRODUCTS</SectionEyebrow><h1>Our Ethiopian <em>collection</em></h1><p className="page-lede">A curated range of traditional Ethiopian processed foods and spices. Product details and current formats are confirmed for each inquiry.</p><Suspense fallback={<div className="catalog-loading" aria-label="Loading products" />}><ProductCatalog /></Suspense></main>
    if (slug && segments.length === 2) return <ProductDetail slug={slug} />
    return notFound()
  }
  if (section === 'journal') {
    if (!slug && segments.length === 1) return <JournalIndex />
    if (slug && segments.length === 2) return <ArticlePage slug={slug} />
    return notFound()
  }
  if (section === 'request-quote' && segments.length === 1) return <ProductInquiry />
  if (section === 'admin') {
    if (segments.length === 1) return <AdminPage />
    if (slug === 'login' && segments.length === 2) return <AdminLogin />
    return notFound()
  }
  if (section === 'our-origins' && segments.length === 1) return <OriginsPage />
  if (section === 'about' && segments.length === 1) return <AboutPage />
  if (section === 'processing-packaging' && segments.length === 1) return <ProcessingPage />
  if (section === 'quality' && segments.length === 1) return <QualityPage />
  if (section === 'global-markets' && segments.length === 1) return <GlobalMarketsPage />
  if (section === 'partnership' && segments.length === 1) return <PartnershipPage />
  if (section === 'contact' && segments.length === 1) return <ContactPage />
  if (section === 'privacy' && segments.length === 1) return <LegalPage kind="privacy" />
  if (section === 'terms' && segments.length === 1) return <LegalPage kind="terms" />
  return notFound()
}
