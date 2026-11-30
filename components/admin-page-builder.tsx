'use client'
import { useState,useEffect } from 'react'
import { CTA_LINKS,SECTION_TYPES,validatePageContent,type PageContent,type PageBlock,type SectionType } from '@/lib/page-content'
import type { StoredMedia } from '@/lib/cms/media-db'
export function AdminPageBuilder({pageKey,revision,initial,library}:{pageKey:string;revision:number;initial:PageContent;library:StoredMedia[]}){
  const [content,setContent]=useState(initial),[ready,setReady]=useState(false)
  useEffect(()=>setReady(true),[])
  const valid=validatePageContent(content)!==null
  const patch=(id:string,change:Partial<PageBlock>)=>setContent(c=>({...c,blocks:c.blocks.map(b=>b.id===id?{...b,...change}:b)}))
  const move=(index:number,delta:number)=>setContent(c=>{const blocks=[...c.blocks],to=index+delta;if(to<0||to>=blocks.length)return c;[blocks[index],blocks[to]]=[blocks[to],blocks[index]];return {...c,blocks}})
  const add=(type:SectionType)=>setContent(c=>c.blocks.length>=12?c:{...c,blocks:[...c.blocks,{id:crypto.randomUUID(),type,heading:'',body:'',mediaId:'',buttonLabel:'',href:'/products',enabled:true}]})
  return <form action="/api/admin/pages" method="post" className="cms-page-builder">
    <input type="hidden" name="page" value={pageKey}/><input type="hidden" name="revision" value={revision}/><input type="hidden" name="action" value="save"/><input type="hidden" name="content" value={JSON.stringify(content)}/>
    <section className="cms-product cms-product-form"><h2>Page introduction</h2><p>Leave fields empty to retain the original design and text. Heading accent is optional when a custom heading is entered.</p>
      {(['eyebrow','heading','accent','description'] as const).map(key=><label key={key}>{({eyebrow:'Eyebrow',heading:'Main heading',accent:'Italic heading accent',description:'Introduction'})[key]}{key==='description'?<textarea rows={4} maxLength={1200} value={content[key]} onChange={e=>setContent(c=>({...c,[key]:e.target.value}))}/>:<input maxLength={key==='heading'?150:key==='accent'?100:80} value={content[key]} onChange={e=>setContent(c=>({...c,[key]:e.target.value}))}/>}</label>)}
    </section>
    <section className="cms-next"><h2>Additional sections ({content.blocks.length}/12)</h2><p>Sections appear after the existing page content in the order below. Save first; only the owner can publish.</p>
      <div className="cms-builder-add">{SECTION_TYPES.map(type=><button className="button button-outline" key={type} type="button" disabled={!ready||content.blocks.length>=12} onClick={()=>add(type)}>+ {type}</button>)}</div>
      {content.blocks.map((b,i)=><article className="cms-product cms-product-form" key={b.id}><div className="cms-section-heading"><h3>{i+1}. {b.type} section</h3><div className="cms-builder-add"><button type="button" className="button button-outline" disabled={i===0} onClick={()=>move(i,-1)}>Move up</button><button type="button" className="button button-outline" disabled={i===content.blocks.length-1} onClick={()=>move(i,1)}>Move down</button><button type="button" className="button button-outline" onClick={()=>setContent(c=>({...c,blocks:c.blocks.filter(item=>item.id!==b.id)}))}>Remove</button></div></div>
        <label>Heading<input value={b.heading} maxLength={150} required onChange={e=>patch(b.id,{heading:e.target.value})}/></label>
        <label>Body<textarea rows={4} value={b.body} maxLength={1200} required={b.type==='text'} onChange={e=>patch(b.id,{body:e.target.value})}/></label>
        {(b.type==='image'||b.type==='video')&&<><label>Media library<select required value={b.mediaId} onChange={e=>patch(b.id,{mediaId:e.target.value})}><option value="">Select an uploaded file</option>{library.filter(m=>m.kind===b.type).map(m=><option key={m.id} value={m.id}>{m.label}</option>)}</select></label>{!library.some(m=>m.kind===b.type)&&<p>Upload a file in a product editor first.</p>}</>}
        {b.type==='cta'&&<><label>Button label<input required maxLength={60} value={b.buttonLabel} onChange={e=>patch(b.id,{buttonLabel:e.target.value})}/></label><label>Destination<select value={b.href} onChange={e=>patch(b.id,{href:e.target.value})}>{CTA_LINKS.map(link=><option key={link}>{link}</option>)}</select></label></>}
        <label className="cms-builder-enabled"><input type="checkbox" checked={b.enabled} onChange={e=>patch(b.id,{enabled:e.target.checked})}/> Show section when published</label>
      </article>)}
    </section>
    {!valid&&<p role="status" className="field-error">Complete all section headings, text, media selections and CTA labels before saving. A heading accent requires a main heading.</p>}
    <button className="button button-green" type="submit" disabled={!ready||!valid}>Save page draft</button>
  </form>
}
