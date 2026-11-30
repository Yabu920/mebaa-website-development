export const MANAGED_PAGES = [
  ['home','Homepage','/'],['our-origins','Our Origins','/our-origins'],['about','About Us','/about'],
  ['processing-packaging','Processing & Packaging','/processing-packaging'],['quality','Quality & Food Safety','/quality'],
  ['global-markets','Global Markets','/global-markets'],['partnership','Partnership','/partnership'],['contact','Contact','/contact'],
] as const
export type PageKey=typeof MANAGED_PAGES[number][0]
export const isPageKey=(value:unknown):value is PageKey=>MANAGED_PAGES.some(([key])=>key===value)
export const SECTION_TYPES=['text','image','video','cta'] as const
export type SectionType=typeof SECTION_TYPES[number]
export const CTA_LINKS=['/products','/request-quote','/contact','/partnership','/our-origins','/about','/quality','/global-markets','/processing-packaging','/journal'] as const
export type PageBlock={id:string;type:SectionType;heading:string;body:string;mediaId:string;buttonLabel:string;href:string;enabled:boolean}
export type PageContent={eyebrow:string;heading:string;accent:string;description:string;blocks:PageBlock[]}
export const emptyPage=():PageContent=>({eyebrow:'',heading:'',accent:'',description:'',blocks:[]})
const object=(value:unknown):Record<string,unknown>|null=>value!==null&&typeof value==='object'&&!Array.isArray(value)?value as Record<string,unknown>:null
const field=(obj:Record<string,unknown>,key:string,max:number):string|null=>typeof obj[key]==='string'&&(obj[key] as string).trim().length<=max?(obj[key] as string).trim():null
export function validatePageContent(input:unknown):PageContent|null{
  const value=object(input);if(!value)return null
  const eyebrow=field(value,'eyebrow',80),heading=field(value,'heading',150),accent=field(value,'accent',100),description=field(value,'description',1200)
  if(eyebrow===null||heading===null||accent===null||description===null||(!heading&&accent)||!Array.isArray(value.blocks)||value.blocks.length>12)return null
  const blocks:PageBlock[]=[],ids=new Set<string>()
  for(const item of value.blocks){
    const b=object(item);if(!b)return null
    const id=field(b,'id',40),type=b.type,h=field(b,'heading',150),body=field(b,'body',1200),mediaId=field(b,'mediaId',36),buttonLabel=field(b,'buttonLabel',60),href=field(b,'href',80)
    if(!id||!/^[a-zA-Z0-9-]+$/.test(id)||ids.has(id)||!SECTION_TYPES.some(t=>t===type)||h===null||body===null||mediaId===null||buttonLabel===null||href===null||typeof b.enabled!=='boolean')return null
    if(!h||((type==='image'||type==='video')&&!/^[a-f0-9-]{36}$/.test(mediaId))||(type==='cta'&&(!buttonLabel||!CTA_LINKS.some(link=>link===href))))return null
    if(type==='text'&&!body)return null
    ids.add(id)
    blocks.push({id,type:type as SectionType,heading:h,body,mediaId:type==='image'||type==='video'?mediaId:'',buttonLabel:type==='cta'?buttonLabel:'',href:type==='cta'?href:'',enabled:b.enabled})
  }
  return {eyebrow,heading,accent,description,blocks}
}
