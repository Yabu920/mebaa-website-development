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
  return errors
}
