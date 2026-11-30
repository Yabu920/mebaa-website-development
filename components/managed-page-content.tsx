import Link from 'next/link'
import type { PageContent } from '@/lib/page-content'
import type { PublicPage } from '@/lib/cms/pages-db'
export function ManagedHeading({content,fallback}:{content?:PageContent;fallback:React.ReactNode}){
  return content?.heading?<>{content.heading}{content.accent&&<><br/><em>{content.accent}</em></>}</>:fallback
}
export function ManagedSections({page,preview=false}:{page?:PublicPage|null;preview?:boolean}){
  if(!page)return null
  return <div className="managed-sections">{page.content.blocks.filter(b=>b.enabled).map(b=>{
    const media=page.media.find(m=>m.id===b.mediaId)
    const src=media?'/api/cms-media/'+media.id+'.'+media.ext+(preview?'?preview=1':''):''
    return <section key={b.id} className={'managed-block managed-block-'+b.type}>
      <div><h2>{b.heading}</h2>{b.body&&<p>{b.body}</p>}{b.type==='cta'&&<Link className="button button-green" href={b.href}>{b.buttonLabel}</Link>}</div>
      {b.type==='image'&&media&&<img loading="lazy" src={src} alt={media.label} width={media.width} height={media.height}/>}
      {b.type==='video'&&media&&<video controls playsInline preload="none" aria-label={media.label}><source src={src} type={media.mime}/></video>}
    </section>
  })}</div>
}
