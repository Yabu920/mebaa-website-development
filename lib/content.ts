export type Product = { name: string; slug: string; descriptor: string; category: string; color: string; note: string }

export const products: Product[] = [
  { name: 'Berbere', slug: 'berbere', descriptor: 'A classic Ethiopian spice blend', category: 'Spice blends', color: '#b94b20', note: 'Warm, layered and deeply aromatic. A signature blend for traditional Ethiopian cooking.' },
  { name: 'Mitmita', slug: 'mitmita', descriptor: 'Bold and aromatic spice blend', category: 'Spice blends', color: '#c45118', note: 'A vibrant, finely ground blend with a distinctive heat and a bright, fragrant finish.' },
  { name: 'Shiro', slug: 'shiro', descriptor: 'Traditional roasted pulse flour', category: 'Flours & pulses', color: '#d99c32', note: 'A comforting Ethiopian pantry staple, enjoyed in a smooth and savory stew.' },
  { name: 'Bula', slug: 'bula', descriptor: 'Rooted in Ethiopian tradition', category: 'Flours & pulses', color: '#b88545', note: 'A traditional ingredient used in recipes passed down through generations.' },
  { name: 'Besso', slug: 'besso', descriptor: 'Nutty roasted barley flour', category: 'Flours & pulses', color: '#a47542', note: 'Roasted barley flour with a gently nutty character and familiar heritage.' },
  { name: 'Koseret Powder', slug: 'koseret-powder', descriptor: 'Aromatic Ethiopian herb powder', category: 'Herbs', color: '#677c34', note: 'A fragrant herb used to bring a distinct, traditional note to Ethiopian dishes.' },
  { name: 'Senafich', slug: 'senafich', descriptor: 'Traditional Ethiopian mustard powder', category: 'Spices', color: '#c28a12', note: 'A bright, warming spice that brings a lively character to sauces and marinades.' },
  { name: 'Abish', slug: 'abish', descriptor: 'A traditional spice blend', category: 'Spices', color: '#b98538', note: 'A valued Ethiopian ingredient with a gently earthy aroma and comforting flavor.' },
]

export const articles = [
  { title: 'The Rich Tradition of Ethiopian Spices', slug: 'ethiopian-spices', category: 'Culture & food', description: 'Ethiopian spices are known for their unique character, bold aromas, and deep cultural roots.' },
  { title: 'From Farm to Global Markets', slug: 'farm-to-global-markets', category: 'Our origins', description: 'A closer look at the path from Ethiopian ingredients to customers around the world.' },
  { title: 'The Versatility of Shiro', slug: 'versatility-of-shiro', category: 'Ingredients', description: 'Discover a much-loved Ethiopian pantry staple and the many ways to enjoy it.' },
]

export const pageContent: Record<string, { eyebrow: string; title: string; italic?: string; intro: string; action?: string; href?: string }> = {
  'our-origins': { eyebrow: 'OUR ORIGINS', title: 'Rooted in Ethiopia’s', italic: 'rich heritage', intro: 'Inspired by Ethiopia’s land, people, and culinary traditions, our products carry a story of authenticity and culture.', action: 'Explore our story', href: '/about' },
  about: { eyebrow: 'ABOUT US', title: 'Bringing Ethiopian', italic: 'flavors to the world', intro: 'MEBAA General Trading PLC is an Ethiopian exporter of processed foods and spices, dedicated to quality, authenticity, and long-term partnerships.', action: 'Learn more', href: '/processing-packaging' },
  'processing-packaging': { eyebrow: 'PROCESSING & PACKAGING', title: 'From raw ingredients', italic: 'to export-ready products', intro: 'Careful cleaning, processing, and packaging are important steps in preserving the quality of Ethiopian foods and spices.', action: 'Our approach', href: '/quality' },
  quality: { eyebrow: 'QUALITY & FOOD SAFETY', title: 'Quality you', italic: 'can trust', intro: 'We are committed to thoughtful quality practices throughout sourcing, processing, and packaging. Contact our team for current product documentation.', action: 'Discuss your needs', href: '/contact' },
  'global-markets': { eyebrow: 'GLOBAL MARKETS', title: 'Ethiopian products', italic: 'for the world', intro: 'We supply Ethiopian processed foods and spices to international buyers seeking authentic, dependable products.', action: 'Partner with us', href: '/partnership' },
  partnership: { eyebrow: 'BECOME A PARTNER', title: 'Let’s grow', italic: 'together', intro: 'Build a long-term, mutually beneficial partnership with MEBAA for a reliable supply of Ethiopian foods and spices.', action: 'Start a conversation', href: '/contact' },
  contact: { eyebrow: 'CONTACT US', title: 'Get in', italic: 'touch', intro: 'Tell us what you are looking for. Our team will review your inquiry and follow up with you.', action: undefined },
}
