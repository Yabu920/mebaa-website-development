import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Globe2, Mountain } from 'lucide-react'
import { ArrowLink, FeatureStrip, SectionEyebrow, TextileEdge } from '@/components/site'
import { products } from '@/lib/content'

const heroImage = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ethiopian%20Flavors%2C%20Crafted%20for%20the%20World-elxCaNWHF8AK72267JcGNPpLP5OPp9.png'

function FallingIngredients() {
  return <div className="falling-ingredients" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <span key={i} className={`ingredient ingredient-${i + 1}`} />)}</div>
}

export function HomePage() {
  return <main>
    <section className="hero-shell">
      <div className="hero-image" role="img" aria-label="Ethiopian spices, herbs, and pulses arranged in a woven serving bowl"><Image src={heroImage} alt="A woven Ethiopian platter filled with colorful spices, chickpeas, herbs, and dried peppers" fill priority sizes="(max-width: 760px) 100vw, 62vw" className="hero-image-asset" /></div>
      <FallingIngredients />
      <div className="hero-copy"><SectionEyebrow>ETHIOPIAN FOODS &amp; SPICES</SectionEyebrow><h1>The taste of<br />Ethiopia, <em>crafted</em><br /><em>for the world</em></h1><p>Premium processed foods and authentic Ethiopian spices, ethically sourced, carefully processed, and export-ready for global markets.</p><div className="hero-buttons"><ArrowLink href="/products">Explore Our Products</ArrowLink><Link href="/partnership" className="button button-outline">Partner With Us</Link></div><FeatureStrip /></div>
      <TextileEdge />
    </section>

    <section className="section-wrap intro-section"><div className="section-heading"><SectionEyebrow>OUR PRODUCTS</SectionEyebrow><h2>A taste of Ethiopia,<br /><em>made to travel.</em></h2></div><div className="intro-aside"><p>Explore a curated selection of traditional Ethiopian processed foods and spices, prepared for international markets.</p><Link href="/products" className="text-link">Browse the collection <ArrowUpRight /></Link></div></section>
    <section className="product-grid section-wrap" aria-label="Featured products">{products.slice(0, 4).map((product, i) => <Link href={`/products/${product.slug}`} className="product-card" key={product.slug}><div className={`product-art product-art-${i + 1}`} style={{ '--spice': product.color } as React.CSSProperties}><span className="bowl-shadow" /><span className="spice-pile" /><span className="product-leaf" /></div><div className="product-card-meta"><div><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.descriptor}</p></div><span className="product-add"><ArrowUpRight /></span></div></Link>)}</section>

    <section className="origin-band"><div className="origin-text"><SectionEyebrow>FROM ETHIOPIA</SectionEyebrow><h2>Our roots are<br />part of <em>every flavor.</em></h2><p>Inspired by Ethiopia’s remarkable food traditions, we bring authentic ingredients to tables around the world.</p><ArrowLink href="/our-origins">Discover our origins</ArrowLink></div><div className="origin-photo"><div className="placeholder-landscape"><Mountain /><span>Replaceable landscape photography</span><small>ETHIOPIA · PHOTO ASSET NEEDED</small></div><div className="origin-note"><Globe2 /><span>From Ethiopia<br /><small>Authentic origins</small></span></div></div></section>

    <section className="section-wrap process-section"><div className="process-copy"><SectionEyebrow>QUALITY &amp; EXPORT</SectionEyebrow><h2>Thoughtfully prepared.<br /><em>Ready for the world.</em></h2><p>From ingredient selection to packaging, every step matters in delivering products that reflect the care of Ethiopian food traditions.</p><ArrowLink href="/processing-packaging">See our approach</ArrowLink></div><div className="process-steps"><div><span>01</span><b>Selection</b><small>Careful ingredient sourcing</small></div><i /><div><span>02</span><b>Processing</b><small>Prepared with attention</small></div><i /><div><span>03</span><b>Packaging</b><small>Made for export markets</small></div></div></section>

    <section className="journal-band"><div className="journal-title"><div><SectionEyebrow>JOURNAL</SectionEyebrow><h2>Stories &amp; <em>insights</em></h2></div><Link href="/journal" className="text-link">All stories <ArrowRight /></Link></div><div className="journal-cards">{['The Rich Tradition of Ethiopian Spices', 'From Farm to Global Markets', 'The Versatility of Shiro'].map((title, i) => <Link key={title} href={`/journal/${['ethiopian-spices', 'farm-to-global-markets', 'versatility-of-shiro'][i]}`} className="journal-card"><div className={`journal-art journal-art-${i + 1}`}><span>PHOTO ASSET NEEDED</span></div><span className="product-category">{['CULTURE & FOOD', 'OUR ORIGINS', 'INGREDIENTS'][i]}</span><h3>{title}</h3><span className="read-more">Read story <ArrowRight /></span></Link>)}</div></section>
    <section className="closing-cta"><span>AUTHENTIC ETHIOPIAN FLAVORS</span><h2>Let’s bring something<br /><em>remarkable to the table.</em></h2><Link href="/request-quote" className="button button-rust">Request a Quote <ArrowRight /></Link></section>
  </main>
}
