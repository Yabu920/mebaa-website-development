import { productPhotoAssets, type MediaAsset } from './media.ts'

export type MeasurementUnit = 'kg' | 'lb' | 'metric ton'
export type ProductImage = MediaAsset & { kind: 'product' | 'packaging' | 'ingredient' }

export type Product = {
  name: string
  slug: string
  descriptor: string
  category: string
  color: string
  note: string
  supportedUnits: MeasurementUnit[]
  status: 'published' | 'draft'
  specifications?: Array<{ label: string; value: string; verified?: boolean }>
  packaging?: string[]
  images?: ProductImage[]
  video?: {src:string;title:string;mime:string}
  model3d?: { src: string; format: 'glb' | 'gltf'; poster?: MediaAsset }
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

// Populate social with confirmed company profile URLs only (label + HTTPS href).
export const companyProfile: CompanyProfile = { social: [] }

export const products: Product[] = [
  { name: 'Berbere', slug: 'berbere', images: [productPhotoAssets.berbere], descriptor: 'A classic Ethiopian spice blend', category: 'Spice blends', color: '#b94b20', note: 'Warm, layered and deeply aromatic. A signature blend for traditional Ethiopian cooking.', supportedUnits: ['kg', 'lb', 'metric ton'], status: 'published' },
  { name: 'Mitmita', slug: 'mitmita', images: [productPhotoAssets.mitmita], descriptor: 'Bold and aromatic spice blend', category: 'Spice blends', color: '#c45118', note: 'A vibrant, finely ground blend with a distinctive heat and a bright, fragrant finish.', supportedUnits: ['kg', 'lb', 'metric ton'], status: 'published' },
  { name: 'Shiro', slug: 'shiro', images: [productPhotoAssets.shiro], descriptor: 'Traditional roasted pulse flour', category: 'Flours & pulses', color: '#d99c32', note: 'A comforting Ethiopian pantry staple, enjoyed in a smooth and savory stew.', supportedUnits: ['kg', 'lb', 'metric ton'], status: 'published' },
  { name: 'Bula', slug: 'bula', images: [productPhotoAssets.bula], descriptor: 'Rooted in Ethiopian tradition', category: 'Flours & pulses', color: '#b88545', note: 'A traditional ingredient used in recipes passed down through generations.', supportedUnits: ['kg', 'lb', 'metric ton'], status: 'published' },
  { name: 'Besso', slug: 'besso', images: [productPhotoAssets.besso], descriptor: 'Nutty roasted barley flour', category: 'Flours & pulses', color: '#a47542', note: 'Roasted barley flour with a gently nutty character and familiar heritage.', supportedUnits: ['kg', 'lb', 'metric ton'], status: 'published' },
  { name: 'Koseret Powder', slug: 'koseret-powder', images: [productPhotoAssets['koseret-powder']], descriptor: 'Aromatic Ethiopian herb powder', category: 'Herbs', color: '#677c34', note: 'A fragrant herb used to bring a distinct, traditional note to Ethiopian dishes.', supportedUnits: ['kg', 'lb', 'metric ton'], status: 'published' },
  { name: 'Senafich', slug: 'senafich', images: [productPhotoAssets.senafich], descriptor: 'Traditional Ethiopian mustard powder', category: 'Spices', color: '#c28a12', note: 'A bright, warming spice that brings a lively character to sauces and marinades.', supportedUnits: ['kg', 'lb', 'metric ton'], status: 'published' },
  { name: 'Abish', slug: 'abish', images: [productPhotoAssets.abish], descriptor: 'A traditional spice blend', category: 'Spices', color: '#b98538', note: 'A valued Ethiopian ingredient with a gently earthy aroma and comforting flavor.', supportedUnits: ['kg', 'lb', 'metric ton'], status: 'published' },
]

export const publishedProducts = products.filter((product) => product.status === 'published')

export type Article = {
  title: string
  slug: string
  category: string
  description: string
  sections: Array<{ heading: string; paragraphs: string[] }>
}

export const articles: Article[] = [
  { title: 'The Rich Tradition of Ethiopian Spices', slug: 'ethiopian-spices', category: 'Culture & food', description: 'Ethiopian spices are known for their unique character, bold aromas, and deep cultural roots.', sections: [
    { heading: 'A pantry shaped by tradition', paragraphs: ['Ethiopian cooking is known for layered aromas and the considered use of spices. Familiar ingredients carry different roles across recipes and households, making the pantry an important part of food culture.', 'Berbere and mitmita are among the spice blends included in MEBAA’s product collection. Each has a distinct character, and buyers can request current product information directly.'] },
    { heading: 'Flavor, context, and care', paragraphs: ['A spice is more than a flavor note: it can connect a dish to shared customs and memories. Presenting these ingredients to new audiences works best when product details stay clear and the cultural context is treated with respect.', 'For wholesale inquiries, include your destination market, preferred format, and the products you would like to discuss.'] },
  ] },
  { title: 'From Farm to Global Markets', slug: 'farm-to-global-markets', category: 'Our origins', description: 'A closer look at the path from Ethiopian ingredients to customers around the world.', sections: [
    { heading: 'A considered route to market', paragraphs: ['Bringing food products to international buyers involves more than choosing an ingredient. Product information, buyer requirements, packaging questions, and destination-market rules all shape the conversation.', 'MEBAA is an Ethiopian exporter of processed foods and spices. Current market coverage, product availability, and documentation should be confirmed directly for each inquiry.'] },
    { heading: 'Start with the buyer brief', paragraphs: ['A useful first inquiry names the products of interest, approximate volume, destination market, and any known labeling or documentation needs.', 'That detail helps make follow-up more relevant without making assumptions about specifications or export commitments.'] },
  ] },
  { title: 'The Versatility of Shiro', slug: 'versatility-of-shiro', category: 'Ingredients', description: 'Discover a much-loved Ethiopian pantry staple and the many ways to enjoy it.', sections: [
    { heading: 'A familiar Ethiopian staple', paragraphs: ['Shiro is a well-known Ethiopian food made from ground pulses and enjoyed in a range of home and restaurant settings. Its place in the pantry speaks to the versatility of pulse-based ingredients.', 'MEBAA lists Shiro in its product collection. Ingredient details and preparation information should be confirmed from current product documentation.'] },
    { heading: 'From pantry to table', paragraphs: ['For a home cook, Shiro can be prepared as a savory stew and served as part of a shared meal. Recipes vary, and individual preferences shape the final texture and seasoning.', 'For product or wholesale questions, contact MEBAA with your destination market and the details you need.'] },
  ] },
]
