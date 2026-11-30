'use client'
import { useEffect, useRef, useState } from 'react'
import { Copy, Download } from 'lucide-react'
import { formatBuyerBrief, validateBrief } from '@/lib/inquiry-contract'
import { usePublicCatalog } from '@/components/catalog-context'

export function BriefActions({ getDraft, kind }: { getDraft: () => unknown; kind: 'rfq' | 'contact' }) {
  const catalog=usePublicCatalog()
  const [status,setStatus]=useState('')
  const [manual,setManual]=useState('')
  const manualRef=useRef<HTMLTextAreaElement>(null)
  useEffect(()=>{if(manual)manualRef.current?.select()},[manual])
  const prepare=()=>{
    setStatus('');setManual('')
    const result=validateBrief(getDraft(),catalog)
    if(!result.ok){setStatus('The draft is incomplete or has changed. Review your details before continuing.');return undefined}
    if(result.value.kind!==kind){setStatus('Invalid draft type.');return undefined}
    return formatBuyerBrief(result.value,catalog)
  }
  const copy=async()=>{
    const text=prepare();if(!text)return
    try {await navigator.clipboard.writeText(text);setStatus('Draft copied. It has not been sent.')}
    catch {setManual(text);setStatus('Clipboard access is unavailable. Select and copy the draft below.')}
  }
  const download=()=>{
    const text=prepare();if(!text)return
    let url: string | undefined
    try {
      url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
      const link=document.createElement('a');link.href=url;link.download=kind==='rfq'?'mebaa-rfq-draft.txt':'mebaa-contact-draft.txt'
      document.body.appendChild(link);link.click();link.remove()
      setStatus('Download requested. No inquiry has been sent.')
    } catch {setManual(text);setStatus('Download unavailable. You can copy the draft below.')}
    finally {if(url){const objectUrl=url;window.setTimeout(()=>URL.revokeObjectURL(objectUrl),1000)}}
  }
  return <div className="brief-actions">
    <div className="brief-action-buttons"><button type="button" className="button button-green" onClick={()=>void copy()}><Copy aria-hidden="true"/> Copy inquiry</button><button type="button" className="button button-outline" onClick={download}><Download aria-hidden="true"/> Download draft</button></div>
    <p className="brief-status" role="status">{status}</p>
    {manual&&<label className="brief-manual">Copy draft manually<textarea ref={manualRef} readOnly rows={8} value={manual}/></label>}
    <p className="form-notice">The file or clipboard contains the buyer details you entered. Keep it private and share only through a trusted channel. MEBAA has not received this inquiry.</p>
  </div>
}
