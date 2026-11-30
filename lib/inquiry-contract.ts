import { publishedProducts, type Product } from './content.ts'
import { validateInquiryItems, type InquiryItem } from './inquiry-basket.ts'
import { validateBuyer, type BuyerDetails, type BuyerField, buyerFieldLimits } from './rfq.ts'

export const INQUIRY_TYPES = [
  ['product', 'Product information'],
  ['export', 'Export and logistics'],
  ['partnership', 'Business partnership'],
  ['other', 'Other inquiry'],
] as const
export type InquiryType = typeof INQUIRY_TYPES[number][0]
export type ContactDetails = { name: string; company: string; email: string; phone: string; destination: string; inquiryType: string; message: string }
export type ContactField = keyof ContactDetails
export const CONTACT_LIMITS: Record<ContactField, number> = { name: 120, company: 160, email: 254, phone: 32, destination: 120, inquiryType: 30, message: 3000 }
export const CONTACT_LABELS: Record<ContactField, string> = { name: 'Your name', company: 'Company name', email: 'Your email', phone: 'Phone / WhatsApp', destination: 'Destination market', inquiryType: 'Inquiry type', message: 'Your message' }
export const CONTACT_REQUIRED: readonly ContactField[] = ['name', 'email', 'destination', 'inquiryType', 'message']
export const emptyContact: ContactDetails = { name: '', company: '', email: '', phone: '', destination: '', inquiryType: '', message: '' }
export const isInquiryType = (value: unknown): value is InquiryType => INQUIRY_TYPES.some(([type]) => type === value)

function record(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : undefined
}
function readFields<T extends Record<string, string>>(value: unknown, keys: readonly (keyof T)[]): T | undefined {
  const source = record(value)
  if (!source || keys.some(key => !Object.prototype.hasOwnProperty.call(source,key) || typeof source[String(key)] !== 'string')) return undefined
  return Object.fromEntries(keys.map(key => [key, (source[String(key)] as string).trim()])) as T
}

export function validateContact(details: ContactDetails): Partial<Record<ContactField, string>> {
  const errors: Partial<Record<ContactField, string>> = {}
  for (const field of CONTACT_REQUIRED) if (!details[field].trim()) errors[field] = `${CONTACT_LABELS[field]} is required.`
  for (const field of Object.keys(CONTACT_LIMITS) as ContactField[]) {
    if (details[field].trim().length > CONTACT_LIMITS[field]) errors[field] = `Use at most ${CONTACT_LIMITS[field]} characters.`
  }
  if (details.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) errors.email = 'Enter a valid email address.'
  if (details.phone.trim() && (!/^[+\d(][\d\s().-]{5,30}$/.test(details.phone.trim()) || (details.phone.match(/\d/g)?.length ?? 0) < 6)) errors.phone = 'Enter a valid phone number.'
  if (details.inquiryType && !isInquiryType(details.inquiryType)) errors.inquiryType = 'Select a listed inquiry type.'
  return errors
}

export type BuyerBrief =
  | { version: 1; kind: 'rfq'; items: InquiryItem[]; buyer: BuyerDetails }
  | { version: 1; kind: 'contact'; details: ContactDetails }
export type BriefResult = { ok: true; value: BuyerBrief } | { ok: false; errors: Record<string, string> }

// Shared untrusted-input boundary for the frontend and future server.
export function validateBrief(input: unknown,catalog:readonly Product[]=publishedProducts): BriefResult {
  const body = record(input)
  if (!body || body.version !== 1) return { ok: false, errors: { form: 'Invalid inquiry format.' } }
  if (body.kind === 'contact') {
    const details = readFields<ContactDetails>(body.details, Object.keys(CONTACT_LIMITS) as ContactField[])
    if (!details) return { ok: false, errors: { form: 'Invalid contact details.' } }
    const errors = validateContact(details)
    return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value: { version: 1, kind: 'contact', details } }
  }
  if (body.kind === 'rfq') {
    const buyer = readFields<BuyerDetails>(body.buyer, Object.keys(buyerFieldLimits) as BuyerField[])
    if (!buyer) return { ok: false, errors: { form: 'Invalid buyer details.' } }
    const errors: Record<string, string> = validateBuyer(buyer)
    const rawItems = body.items
    if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > catalog.length) return { ok: false, errors: { ...errors, items: 'Review your product selection and quantities.' } }
    const items = validateInquiryItems(rawItems,catalog)
    // Never silently accept a partial or deduplicated submission.
    if (items.length !== rawItems.length) errors.items = 'Review your product selection and quantities.'
    return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value: { version: 1, kind: 'rfq', items, buyer } }
  }
  return { ok: false, errors: { form: 'Unknown inquiry type.' } }
}

export function formatBuyerBrief(brief: BuyerBrief,catalog:readonly Product[]=publishedProducts): string {
  const lines = ['MEBAA GENERAL TRADING PLC', brief.kind === 'rfq' ? 'REQUEST FOR QUOTE — BUYER DRAFT' : 'CONTACT INQUIRY — BUYER DRAFT', 'Not submitted. This document is not an order, quote or confirmation.', '']
  if (brief.kind === 'rfq') {
    lines.push('PRODUCTS')
    for (const item of brief.items) lines.push(`- ${catalog.find(p=>p.slug===item.slug)?.name ?? item.slug}: ${item.quantity} ${item.unit} | ${item.packaging}`)
    const b=brief.buyer
    lines.push('', 'BUYER DETAILS', `Name: ${b.name}`, `Company: ${b.company || 'Not provided'}`, `Email: ${b.email}`, `Phone: ${b.phone}`, `Business type: ${b.businessType}`, `Destination: ${b.destination}`, `Shipping preferences: ${b.shippingPreferences || 'To be discussed'}`, `Additional requirements: ${b.additionalRequirements || 'None stated'}`)
  } else {
    const d=brief.details
    lines.push(`Inquiry: ${INQUIRY_TYPES.find(([key])=>key===d.inquiryType)?.[1] ?? d.inquiryType}`, `Name: ${d.name}`, `Company: ${d.company || 'Not provided'}`, `Email: ${d.email}`, `Phone: ${d.phone || 'Not provided'}`, `Destination: ${d.destination}`, '', 'MESSAGE', d.message)
  }
  return lines.join('\n')+'\n'
}
