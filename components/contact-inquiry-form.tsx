'use client'

import { ArrowRight } from 'lucide-react'
import { SectionEyebrow } from '@/components/site'

export function ContactInquiryForm() {
  return <form className="inquiry-form contact-inquiry-form" onSubmit={(event) => event.preventDefault()} aria-describedby="contact-preview-notice">
    <SectionEyebrow>PRODUCT &amp; MARKET INQUIRY</SectionEyebrow>
    <div className="form-grid">
      <label><span className="contact-field-label">Your name <span aria-hidden="true">*</span></span><input name="name" autoComplete="name" required placeholder="Full name" /></label>
      <label><span className="contact-field-label">Company name</span><input name="company" autoComplete="organization" placeholder="Company" /></label>
      <label><span className="contact-field-label">Your email <span aria-hidden="true">*</span></span><input type="email" name="email" autoComplete="email" required placeholder="you@company.com" /></label>
      <label><span className="contact-field-label">Phone / WhatsApp</span><input type="tel" name="phone" autoComplete="tel" placeholder="+ country code and number" /></label>
      <label><span className="contact-field-label">Destination market <span aria-hidden="true">*</span></span><input name="destination" autoComplete="country-name" required placeholder="Country or region" /></label>
      <label><span className="contact-field-label">Inquiry type <span aria-hidden="true">*</span></span><select name="inquiryType" defaultValue="" required><option value="" disabled>Select inquiry type</option><option value="product">Product information</option><option value="export">Export and logistics</option><option value="partnership">Business partnership</option><option value="other">Other inquiry</option></select></label>
      <label className="form-wide"><span className="contact-field-label">Your message <span aria-hidden="true">*</span></span><textarea name="message" rows={5} required placeholder="Products, quantities, packaging, documentation…" /></label>
    </div>
    <p className="form-notice" id="contact-preview-notice">This form is a frontend preview only. It does not send or store information.</p>
    <button className="button button-rust" type="button" disabled>Send inquiry <ArrowRight aria-hidden="true" /></button>
  </form>
}
