export type BuyerDetails = {
  name: string
  company: string
  email: string
  phone: string
  businessType: string
  destination: string
  shippingPreferences: string
  additionalRequirements: string
}
export type BuyerField = keyof BuyerDetails
export type BuyerErrors = Partial<Record<BuyerField, string>>
export const BUSINESS_TYPES = ['Importer', 'Distributor', 'Wholesaler', 'Retailer', 'Food service', 'Other'] as const
export const buyerFieldLimits: Record<BuyerField, number> = { name: 120, company: 160, email: 254, phone: 32, businessType: 40, destination: 120, shippingPreferences: 2000, additionalRequirements: 3000 }
export const requiredBuyerFields: BuyerField[] = ['name', 'email', 'phone', 'businessType', 'destination']
export const buyerFieldLabels: Record<BuyerField, string> = {
  name: 'Your name', company: 'Company', email: 'Business email', phone: 'Buyer phone', businessType: 'Business type',
  destination: 'Destination market', shippingPreferences: 'Shipping preferences', additionalRequirements: 'Additional requirements',
}

export function validateBuyer(buyer: BuyerDetails): BuyerErrors {
  const errors: BuyerErrors = {}
  for (const field of requiredBuyerFields) if (!buyer[field].trim()) errors[field] = `${buyerFieldLabels[field]} is required.`
  if (buyer.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyer.email.trim())) errors.email = 'Enter a valid business email address.'
  if (buyer.phone.trim() && (!/^[+\d(][\d\s().-]{5,24}$/.test(buyer.phone.trim()) || (buyer.phone.match(/\d/g)?.length ?? 0) < 6)) errors.phone = 'Enter a valid phone number.'
  for (const field of Object.keys(buyerFieldLimits) as BuyerField[]) if (buyer[field].trim().length > buyerFieldLimits[field]) errors[field] = `Use at most ${buyerFieldLimits[field]} characters.`
  if (buyer.businessType.trim() && !BUSINESS_TYPES.some(type => type === buyer.businessType.trim())) errors.businessType = 'Select a listed business type.'
  return errors
}
