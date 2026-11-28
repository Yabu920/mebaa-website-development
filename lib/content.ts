export type Product = {
  name: string
  slug: string
  descriptor: string
  category: string
  color: string
  note: string
  specifications?: Array<{ label: string; value: string }>
  packaging?: string[]
  images?: Array<{ src: string; alt: string; kind: 'product' | 'packaging' | 'ingredient' }>
  faqs?: Array<{ question: string; answer: string }>
  documents?: Array<{ label: string; href?: string; status: 'available' | 'request' }>
  verifiedCertifications?: Array<{ name: string; issuer?: string; scope?: string; documentHref?: string }>
  seo?: { title?: string; description?: string; keywords?: string[] }
}

export type CompanyProfile = {
  history?: string
  mission?: string
  vision?: string
  contact?: { email?: string; phone?: string; address?: string }
  social?: Array<{ label: string; href: string }>
  verifiedCertifications?: Array<{ name: string; issuer?: string; scope?: string; documentHref?: string }>
}

export const companyProfile: CompanyProfile = {}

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
