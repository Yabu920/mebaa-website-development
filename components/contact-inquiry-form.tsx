'use client'

import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { SectionEyebrow } from '@/components/site'
import { BriefActions } from '@/components/brief-actions'
import { CONTACT_LABELS, CONTACT_LIMITS, CONTACT_REQUIRED, INQUIRY_TYPES, emptyContact, isInquiryType, validateContact, type ContactDetails, type ContactField } from '@/lib/inquiry-contract'

export function ContactInquiryForm() {
  const params=useSearchParams()
  const type=params.get('type')
  const [details,setDetails]=useState<ContactDetails>(()=>({...emptyContact,inquiryType:isInquiryType(type)?type:''}))
  const [errors,setErrors]=useState<Partial<Record<ContactField,string>>>({})
  const [review,setReview]=useState(false)
  const [ready,setReady]=useState(false)
  useEffect(()=>setReady(true),[])
  const heading=useRef<HTMLHeadingElement>(null)
  useEffect(()=>{if(isInquiryType(type)){setDetails(current=>({...current,inquiryType:type}));setReview(false)}},[type])
  const update=(key:ContactField,value:string)=>{setDetails(current=>({...current,[key]:value}));setErrors(current=>({...current,[key]:undefined}))}
  const fields=(Object.keys(CONTACT_LABELS) as ContactField[])
  return <form className="inquiry-form contact-inquiry-form" noValidate onSubmit={event=>{
    event.preventDefault()
    if(review)return
    const validation=validateContact(details)
    setErrors(validation)
    const first=Object.keys(validation)[0]
    if(first){document.getElementById(`contact-${first}`)?.focus();return}
    setReview(true)
  }} aria-describedby="contact-preview-notice">
    <SectionEyebrow>{details.inquiryType==='partnership'?'BUSINESS PARTNERSHIP':'PRODUCT & MARKET INQUIRY'}</SectionEyebrow>
    {review?<ContactReview details={details} heading={heading} onEdit={()=>setReview(false)}/>:<>
      <h2 className="contact-form-heading" tabIndex={-1} ref={heading}>Prepare your inquiry</h2>
      <p className="inquiry-step-copy">Fields marked * are required. No message is sent from this preview.</p>
      <div className="form-grid">{fields.map(key=>{
        const id=`contact-${key}`
        // No named controls: native form submission before hydration cannot expose buyer details in a URL.
        const common={id,value:details[key],required:CONTACT_REQUIRED.includes(key),maxLength:CONTACT_LIMITS[key], 'aria-invalid':Boolean(errors[key]),'aria-describedby':errors[key]?`${id}-error`:undefined}
        return <label key={key} className={key==='message'?'form-wide':undefined} htmlFor={id}><span className="contact-field-label">{CONTACT_LABELS[key]}{CONTACT_REQUIRED.includes(key)&&<> <span aria-hidden="true">*</span></>}</span>
          {key==='inquiryType'?<select {...common} onChange={e=>update(key,e.target.value)}><option value="">Select inquiry type</option>{INQUIRY_TYPES.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select>:key==='message'?<textarea {...common} rows={5} onChange={e=>update(key,e.target.value)} placeholder="Products, quantities, packaging, documentation…"/>:<input {...common} onChange={e=>update(key,e.target.value)} type={key==='email'?'email':key==='phone'?'tel':'text'} autoComplete={key==='name'?'name':key==='company'?'organization':key==='email'?'email':key==='phone'?'tel':'country-name'}/>}
          {errors[key]&&<small className="field-error" id={`${id}-error`} role="alert">{errors[key]}</small>}
        </label>
      })}</div>
      <button className="button button-rust" type="submit" disabled={!ready}>Review inquiry <ArrowRight aria-hidden="true"/></button>
    </>}
    <p className="form-notice" id="contact-preview-notice">This form prepares a draft in your current page session. It does not transmit or save personal details to MEBAA.</p>
  </form>
}
function ContactReview({details,heading,onEdit}:{details:ContactDetails;heading:React.RefObject<HTMLHeadingElement|null>;onEdit:()=>void}){
  useEffect(()=>{heading.current?.focus()},[heading])
  return <><h2 className="contact-form-heading" ref={heading} tabIndex={-1}>Review your inquiry</h2><dl className="contact-review">{(Object.keys(CONTACT_LABELS) as ContactField[]).map(key=><div key={key}><dt>{CONTACT_LABELS[key]}</dt><dd>{key==='inquiryType'?INQUIRY_TYPES.find(([type])=>type===details[key])?.[1]:details[key]||'Not provided'}</dd></div>)}</dl><BriefActions kind="contact" getDraft={()=>({version:1,kind:'contact',details})}/><button type="button" className="button button-outline" onClick={onEdit}><ArrowLeft aria-hidden="true"/> Edit details</button></>
}
