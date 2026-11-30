import Link from 'next/link'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { currentAdmin } from '@/lib/cms/http'
import { openLocalCms } from '@/lib/cms/database'
import { getManagedPage } from '@/lib/cms/pages-db'
import { listMedia } from '@/lib/cms/media-db'
import { MANAGED_PAGES,isPageKey } from '@/lib/page-content'
import { AdminPageBuilder } from '@/components/admin-page-builder'
import { ManagedSections } from '@/components/managed-page-content'
export const metadata:Metadata={title:'Page builder',robots:{index:false,follow:false}}
export const dynamic='force-dynamic'
export const runtime='nodejs'
export default async function Pages({searchParams}:{searchParams:Promise<{page?:string;saved?:string;error?:string}>}){
  const user=await currentAdmin().catch(()=>null)
  if(!user)redirect('/admin/login')
  const query=await searchParams,key=isPageKey(query.page)?query.page:'home'
  const db=openLocalCms()
  let draft,library
  try{draft=getManagedPage(db,key);library=listMedia(db)}finally{db.close()}
  const selected=MANAGED_PAGES.find(([id])=>id===key)!
  return <main className="cms-page"><aside className="cms-sidebar"><Link href="/admin">← Dashboard</Link><p>PAGE CONTENT</p>{MANAGED_PAGES.map(([id,label])=><Link key={id} aria-current={id===key?'page':undefined} href={'/admin/pages?page='+id}>{label}</Link>)}<Link href={selected[2]}>View public page</Link></aside><div className="cms-main"><div className="cms-heading"><div><p>LOCAL PAGE BUILDER</p><h1>{selected[1]}</h1><span>Draft revision {draft.revision} · {draft.publishedRevision===null?'Original source content live':'Live revision '+draft.publishedRevision}</span></div><Link className="button button-outline" href={selected[2]}>View public page</Link></div>
    {query.saved&&<p className="cms-success" role="status">Page action completed.</p>}{query.error&&<p role="alert" className="field-error">Page action failed. Check content, media and the latest revision.</p>}
    <p className="form-notice">Local development only. Existing layouts and functional modules stay in place. Verify all company claims and media rights before publishing.</p>
    <AdminPageBuilder key={key+':'+draft.revision} pageKey={key} revision={draft.revision} initial={draft.content} library={library}/>
    <section className="cms-next cms-product"><h2>Saved draft preview</h2><p>Custom introduction: {draft.content.heading||'Original heading'} {draft.content.accent}</p><p>{draft.content.description||'Original introduction'}</p><ManagedSections page={{content:draft.content,media:library}} preview/></section>
    {user.role==='owner'&&<div className="cms-publication-actions">{(draft.publishedRevision!==draft.revision||draft.publishedRevision===null)&&<form action="/api/admin/pages" method="post"><input type="hidden" name="page" value={key}/><input type="hidden" name="revision" value={draft.revision}/><button className="button button-green" name="action" value="publish">Publish saved page</button></form>}{draft.publishedRevision!==null&&<form action="/api/admin/pages" method="post"><input type="hidden" name="page" value={key}/><input type="hidden" name="revision" value={draft.revision}/><button className="button button-outline" name="action" value="reset-live">Restore original live page</button></form>}</div>}
  </div></main>
}
