import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Globe2 } from 'lucide-react'
import { ArrowLink, FeatureStrip, PhotoPlaceholder, SectionEyebrow, TextileEdge } from '@/components/site'
import { articles, type Product } from '@/lib/content'
import { heroIngredientAssets, mediaAssets, heroEditorialPhoto, productPhotoAssets, getPrimaryProductImage, editorialAssets } from '@/lib/media'
import { HeroMedia } from '@/components/hero-media'
import { selectHeroPhotos, selectHeroMotion } from '@/lib/hero'
import { JournalMedia } from '@/components/journal-media'
import { ManagedHeading,ManagedSections } from '@/components/managed-page-content'
import type { PublicPage } from '@/lib/cms/pages-db'
import { ProductVisual } from '@/components/product-visual'


export function HomePage({catalog: publishedProducts,page}:{catalog:readonly Product[];page?:PublicPage|null}) {
  const heroPhotos = selectHeroPhotos(productPhotoAssets).flatMap(photo=>{const product=publishedProducts.find(p=>p.slug===photo.key);return product?[{...photo,label:product.name}]:[]})
  const heroMotion = selectHeroMotion(heroIngredientAssets, heroPhotos)
  return <main>
    <section className="hero-shell hero-composed">
      <div className="hero-copy"><SectionEyebrow>{page?.content.eyebrow||'ETHIOPIAN FOODS & SPICES'}</SectionEyebrow><h1><ManagedHeading content={page?.content} fallback={<>The taste of<br />Ethiopia, <em>crafted</em><br /><em>for the world</em></>}/></h1><p>{page?.content.description||'Explore Ethiopian processed foods and spices. Product details and export requirements are confirmed for each inquiry.'}</p><div className="hero-buttons"><ArrowLink href="/products">Explore Our Products</ArrowLink><Link href="/partnership" className="button button-outline">Partner With Us</Link></div><FeatureStrip /></div>
      <HeroMedia asset={mediaAssets['hero-bowl']} editorialPhoto={heroEditorialPhoto} photos={heroPhotos} motion={heroMotion} />
      <TextileEdge />
    </section>

    <section className="section-wrap intro-section"><div className="section-heading"><SectionEyebrow>OUR PRODUCTS</SectionEyebrow><h2>A taste of Ethiopia,<br /><em>made to travel.</em></h2></div><div className="intro-aside"><p>Explore a curated selection of traditional Ethiopian processed foods and spices, prepared for international markets.</p><Link href="/products" className="text-link">Browse the collection <ArrowUpRight /></Link></div></section>
    <section className="product-grid section-wrap" aria-label="Featured products">{publishedProducts.slice(0, 4).map((product, i) => <Link href={`/products/${product.slug}`} className="product-card" key={product.slug}><ProductVisual color={product.color} number={(i % 4) + 1} variant="catalog" label={`${product.name}, approved product image unavailable`} asset={getPrimaryProductImage(product.images)} /><div className="product-card-meta"><div><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.descriptor}</p></div><span className="product-add"><ArrowUpRight /></span></div></Link>)}</section>

    <section className="origin-band"><div className="origin-text"><SectionEyebrow>FROM ETHIOPIA</SectionEyebrow><h2>Our roots are<br />part of <em>every flavor.</em></h2><p>Inspired by Ethiopia’s remarkable food traditions, we bring authentic ingredients to tables around the world.</p><ArrowLink href="/our-origins">Discover our origins</ArrowLink></div><div className="origin-photo"><PhotoPlaceholder label="Company and origin photography" asset={editorialAssets.origins ?? mediaAssets.company} className="placeholder-landscape" /><div className="origin-note"><Globe2 /><span>From Ethiopia<br /><small>Authentic origins</small></span></div></div></section>

    <section className="section-wrap process-section"><div className="process-copy"><SectionEyebrow>QUALITY &amp; EXPORT</SectionEyebrow><h2>Clear details.<br /><em>Thoughtful conversations.</em></h2><p>Product information, packaging preferences, and destination requirements all matter. Share your needs so current details can be confirmed directly.</p><ArrowLink href="/processing-packaging">Explore the process</ArrowLink></div><div className="process-steps"><div><span>01</span><b>Product</b><small>Choose what interests you</small></div><i /><div><span>02</span><b>Market</b><small>Share your destination</small></div><i /><div><span>03</span><b>Requirements</b><small>Discuss the details</small></div></div></section>

    <section className="journal-band"><div className="journal-title"><div><SectionEyebrow>JOURNAL</SectionEyebrow><h2>Stories &amp; <em>insights</em></h2></div><Link href="/journal" className="text-link">All stories <ArrowRight /></Link></div><div className="journal-cards">{articles.map((article, index) => <Link key={article.slug} href={`/journal/${article.slug}`} className="journal-card"><JournalMedia slug={article.slug} className={`journal-art journal-art-${index + 1}`} /><span className="product-category">{article.category}</span><h3>{article.title}</h3><span className="read-more">Read story <ArrowRight /></span></Link>)}</div></section>
    <section className="home-buyer-guide"><div className="home-buyer-heading"><SectionEyebrow>FOR BUYERS &amp; PARTNERS</SectionEyebrow><h2>A useful inquiry<br /><em>starts with context.</em></h2><p>Product availability, packaging, and export documentation are confirmed directly. These details help focus the conversation.</p><Link href="/request-quote" className="text-link">Prepare an inquiry <ArrowRight /></Link></div><div className="home-buyer-list"><article><span>01</span><div><b>Products of interest</b><small>Tell us which products you would like to discuss.</small></div></article><article><span>02</span><div><b>Destination market</b><small>Share the country or region for your inquiry.</small></div></article><article><span>03</span><div><b>Buyer requirements</b><small>Include volumes, formats, or documents you need to review.</small></div></article></div></section>
    <section className="home-faq"><div><SectionEyebrow>COMMON QUESTIONS</SectionEyebrow><h2>Before you <em>reach out.</em></h2></div><div className="faq-list"><details><summary>Can I find current product specifications here?<span aria-hidden="true">+</span></summary><p>No. Product specifications, packaging, and availability are confirmed directly for each inquiry.</p></details><details><summary>Which export markets does MEBAA serve?<span aria-hidden="true">+</span></summary><p>Destination coverage is not published in this preview. Contact MEBAA with your market so current information can be discussed.</p></details><details><summary>Can I submit an inquiry through this website?<span aria-hidden="true">+</span></summary><p>You can prepare, review, copy or download a draft. The forms do not send or store submissions on a MEBAA server yet.</p></details></div></section>
    <section className="closing-cta"><span>AUTHENTIC ETHIOPIAN FLAVORS</span><h2>Let’s bring something<br /><em>remarkable to the table.</em></h2><Link href="/request-quote" className="button button-rust">Request a Quote <ArrowRight /></Link></section>
    <ManagedSections page={page}/>
  </main>
}
