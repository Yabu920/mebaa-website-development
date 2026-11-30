'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Plus, Trash2 } from 'lucide-react'
import { SectionEyebrow } from '@/components/site'
import { ProductVisual } from '@/components/product-visual'
import { getPrimaryProductImage } from '@/lib/media'
import type { MeasurementUnit } from '@/lib/content'
import { usePublicCatalog } from '@/components/catalog-context'
import { handleInquiryStorageEvent, MAX_INQUIRY_QUANTITY, PACKAGING_OPTIONS, parseInquiryQuantity, readInquiryBasket, writeInquiryBasket, type InquiryItem } from '@/lib/inquiry-basket'

import { buyerFieldLabels, buyerFieldLimits, BUSINESS_TYPES, requiredBuyerFields, validateBuyer, type BuyerDetails, type BuyerField } from '@/lib/rfq'
import { BriefActions } from '@/components/brief-actions'
import type { ChangeEvent } from 'react'

const emptyBuyer: BuyerDetails = { name: '', company: '', email: '', phone: '', businessType: '', destination: '', shippingPreferences: '', additionalRequirements: '' }

export function ProductInquiry() {
  const publishedProducts=usePublicCatalog()
  const [items, setItems] = useState<InquiryItem[]>([])
  const [quantityDrafts, setQuantityDrafts] = useState<Record<string, string>>({})
  const [productError, setProductError] = useState('')
  const previousStep = useRef(0)
  const itemsRef = useRef<InquiryItem[]>([])
  const [step, setStep] = useState(0)
  const stepRef = useRef(step)
  stepRef.current = step
  const [buyer, setBuyer] = useState<BuyerDetails>(emptyBuyer)
  const [errors, setErrors] = useState<Partial<Record<BuyerField, string>>>({})
  useEffect(() => {
    const sync = () => {
      const latestItems = readInquiryBasket(publishedProducts)
      const changed = JSON.stringify(latestItems) !== JSON.stringify(itemsRef.current)
      itemsRef.current = latestItems
      setItems(latestItems)
      if (changed && stepRef.current > 0) setStep(0)
    }
    const syncExternalStorage = (event: StorageEvent) => { if (handleInquiryStorageEvent(event,publishedProducts)) { setQuantityDrafts({}); sync() } }
    sync()
    window.addEventListener('mebaa-basket-change', sync)
    window.addEventListener('storage', syncExternalStorage)
    return () => { window.removeEventListener('mebaa-basket-change', sync); window.removeEventListener('storage', syncExternalStorage) }
  }, [publishedProducts])
  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step
      document.getElementById('inquiry-heading')?.focus()
    }
  }, [step])
  const saveItems = (next: InquiryItem[]) => {
    itemsRef.current = next
    setItems(next)
    setProductError('')
    writeInquiryBasket(next,publishedProducts)
  }
  const quantityValue = (item: InquiryItem) => quantityDrafts[item.slug] ?? String(item.quantity)
  const editQuantity = (item: InquiryItem, value: string) => {
    setQuantityDrafts((current) => ({ ...current, [item.slug]: value }))
    const quantity = parseInquiryQuantity(value)
    if (quantity !== undefined) saveItems(items.map((entry) => entry.slug === item.slug ? { ...entry, quantity } : entry))
  }
  const removeItem = (slug: string) => {
    setQuantityDrafts((current) => { const next = { ...current }; delete next[slug]; return next })
    saveItems(items.filter((entry) => entry.slug !== slug))
  }
  const validateProducts = () => {
    const latest = readInquiryBasket(publishedProducts)
    if (!latest.length || JSON.stringify(latest) !== JSON.stringify(itemsRef.current)) {
      itemsRef.current = latest
      setItems(latest)
      setQuantityDrafts({})
      setStep(0)
      setProductError('Please review your current product selection before continuing.')
      return false
    }
    if (latest.some((item) => parseInquiryQuantity(quantityValue(item)) === undefined)) {
      setProductError('Enter a valid positive quantity for every product.')
      setStep(0)
      return false
    }
    setProductError('')
    return true
  }
  const available = publishedProducts.filter((product) => !items.some((item) => item.slug === product.slug))
  const selected = useMemo(() => items.flatMap((item) => {
    const product = publishedProducts.find((candidate) => candidate.slug === item.slug)
    return product ? [{ item, product }] : []
  }), [items,publishedProducts])
  const setBuyerField = (field: BuyerField, value: string) => {
    setBuyer((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }
  const continueToReview = () => {
    const validation = validateBuyer(buyer)
    setErrors(validation)
    if (Object.keys(validation).length === 0 && validateProducts()) setStep(2)
    else if (Object.keys(validation).length) document.getElementById(`buyer-${Object.keys(validation)[0]}`)?.focus()
  }
  const field = (key: BuyerField) => {
    const id = `buyer-${key}`
    const common = { id, value: buyer[key], onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setBuyerField(key, event.target.value), required: requiredBuyerFields.includes(key), maxLength: buyerFieldLimits[key], 'aria-invalid': Boolean(errors[key]), 'aria-describedby': errors[key] ? `${id}-error` : undefined }
    return <label key={key} htmlFor={id}><span className="contact-field-label">{buyerFieldLabels[key]}{requiredBuyerFields.includes(key) && <> <span aria-hidden="true">*</span></>}</span>{key === 'businessType' ? <select {...common}><option value="">Select business type</option>{BUSINESS_TYPES.map(type=><option key={type}>{type}</option>)}</select> : key === 'shippingPreferences' || key === 'additionalRequirements' ? <textarea {...common} rows={3} /> : <input {...common} type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'} autoComplete={key === 'name' ? 'name' : key === 'company' ? 'organization' : key === 'email' ? 'email' : key === 'phone' ? 'tel' : key === 'destination' ? 'country-name' : undefined} />}{errors[key] && <small className="field-error" id={`${id}-error`} role="alert">{errors[key]}</small>}</label>
  }

  return <main className="inquiry-page section-wrap"><div className="inquiry-intro"><SectionEyebrow>REQUEST A QUOTE</SectionEyebrow><h1>Build your <em>inquiry.</em></h1><p>Select products, share approximate quantities and packaging, then review your buyer details. Prepare a private draft to copy or download. This website does not transmit your buyer details.</p></div>
    <section className="inquiry-panel" aria-labelledby="inquiry-heading"><nav className="step-indicator" aria-label="Inquiry steps">{['Products', 'Buyer details', 'Review'].map((label, index) => <button type="button" key={label} className={step === index ? 'step-current' : index < step ? 'step-complete' : ''} aria-current={step === index ? 'step' : undefined} disabled={index > step || index === step} onClick={() => setStep(index)}><b>0{index + 1}</b><small>{label}</small></button>)}</nav>
      {step === 0 && <><h2 id="inquiry-heading" tabIndex={-1}>Choose products</h2><p className="inquiry-step-copy">Product quantities and selections are saved only in this browser. Personal details are never added to the basket.</p>{selected.length > 0 ? <div className="quote-products">{selected.map(({ item, product }) => <div className="quote-product-row" key={item.slug}><div className="quote-product-title"><div className="quote-product-thumb"><ProductVisual color={product.color} number={1} variant="catalog" label={`${product.name} photograph`} asset={getPrimaryProductImage(product.images)} /></div><div><b>{product.name}</b><small>{product.category}</small></div></div><div className="quote-product-fields"><label htmlFor={`quantity-${item.slug}`}><span>Quantity</span><input id={`quantity-${item.slug}`} type="number" min="0" max={MAX_INQUIRY_QUANTITY} step="any" required value={quantityValue(item)} aria-invalid={parseInquiryQuantity(quantityValue(item)) === undefined} aria-describedby={parseInquiryQuantity(quantityValue(item)) === undefined ? `quantity-error-${item.slug}` : undefined} onChange={(event) => editQuantity(item, event.target.value)} />{parseInquiryQuantity(quantityValue(item)) === undefined && <small className="field-error" id={`quantity-error-${item.slug}`}>Enter a quantity greater than zero.</small>}</label><label htmlFor={`unit-${item.slug}`}><span>Unit</span><select id={`unit-${item.slug}`} value={item.unit} onChange={(event) => saveItems(items.map((entry) => entry.slug === item.slug ? { ...entry, unit: event.target.value as MeasurementUnit } : entry))}>{product.supportedUnits.map((unit) => <option key={unit}>{unit}</option>)}</select></label><label htmlFor={`packaging-${item.slug}`}><span>Packaging</span><select id={`packaging-${item.slug}`} value={item.packaging} onChange={(event) => saveItems(items.map((entry) => entry.slug === item.slug ? { ...entry, packaging: event.target.value } : entry))}>{(product.packaging?.length ? product.packaging : PACKAGING_OPTIONS).map((option) => <option key={option}>{option}</option>)}</select></label></div><button type="button" className="remove-product" onClick={() => removeItem(item.slug)} aria-label={`Remove ${product.name}`}><Trash2 aria-hidden="true" /></button></div>)}</div> : <p className="empty-basket">No products selected yet. Add products from the list below.</p>}{available.length > 0 && <div className="inquiry-add-list"><h3>Add products</h3>{available.map((product) => <button type="button" key={product.slug} onClick={() => saveItems([...items, { slug: product.slug, quantity: 1, unit: product.supportedUnits[0], packaging: product.packaging?.[0] ?? PACKAGING_OPTIONS[0] }])}><span>{product.name}<small>{product.category}</small></span><Plus aria-hidden="true" /></button>)}</div>}{productError && <p className="field-error" role="alert">{productError}</p>}<button type="button" className="button button-rust" disabled={items.length === 0} onClick={() => { if (validateProducts()) setStep(1) }}>Continue to buyer details <ArrowRight /></button></>}
      {step === 1 && <><h2 id="inquiry-heading" tabIndex={-1}>Buyer details</h2><p className="inquiry-step-copy">Fields marked * are required. Details remain in this page session and are cleared when you leave.</p><div className="buyer-fields">{(['name', 'company', 'email', 'phone', 'businessType', 'destination', 'shippingPreferences', 'additionalRequirements'] as BuyerField[]).map(field)}</div><div className="wizard-actions"><button type="button" className="button button-outline" onClick={() => setStep(0)}><ArrowLeft /> Back</button><button type="button" className="button button-rust" onClick={continueToReview}>Review inquiry <ArrowRight /></button></div></>}
      {step === 2 && <><h2 id="inquiry-heading" tabIndex={-1}>Review your inquiry</h2><div className="review-section"><h3>Products</h3>{selected.map(({ item, product }) => <p key={item.slug}><b>{product.name}</b> · {item.quantity} {item.unit} · {item.packaging}</p>)}</div><div className="review-section"><h3>Buyer details</h3><p>{buyer.name}{buyer.company && ` · ${buyer.company}`}<br />{buyer.email} · {buyer.phone}<br />{buyer.businessType} · {buyer.destination}</p>{buyer.shippingPreferences && <p><b>Shipping preferences:</b> {buyer.shippingPreferences}</p>}{buyer.additionalRequirements && <p><b>Additional requirements:</b> {buyer.additionalRequirements}</p>}</div><p className="form-notice">Review only: the RFQ is not transmitted or saved to MEBAA. A secure submission service is not connected.</p><BriefActions kind="rfq" getDraft={()=>validateProducts()?{version:1,kind:'rfq',items:readInquiryBasket(publishedProducts),buyer}:null}/><div className="wizard-actions"><button type="button" className="button button-outline" onClick={() => setStep(1)}><ArrowLeft /> Edit details</button><button type="button" className="button button-rust" onClick={() => setStep(0)}><Check /> Return to basket</button></div></>}
    </section>
  </main>
}
