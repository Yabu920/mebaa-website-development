import Link from 'next/link'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { BrandMark } from '@/components/site'
import { currentAdmin } from '@/lib/cms/http'
import { openLocalCms, listDrafts, type AdminUser, type ProductDraft } from '@/lib/cms/database'
export const metadata:Metadata={title:'MEBAA local CMS',robots:{index:false,follow:false}}
export const dynamic='force-dynamic'
export const runtime='nodejs'
export default async function Admin({searchParams}:{searchParams:Promise<{saved?:string;conflict?:string}>}){
  let user:AdminUser|null=null, drafts:ProductDraft[]=[]
  try{
    user=await currentAdmin()
    if(user){const db=openLocalCms();try{drafts=listDrafts(db)}finally{db.close()}}
  }catch{user=null}
  if(!user)redirect('/admin/login')
  const query=await searchParams
  return <main className="cms-page"><aside className="cms-sidebar"><BrandMark compact/><p>LOCAL CONTROL CENTER</p><a href="#overview">Overview</a><a href="#products">Product drafts</a><Link href="/">Public website</Link><form action="/api/admin/session" method="post"><input type="hidden" name="action" value="logout"/><button type="submit" className="button button-outline">Sign out</button></form></aside><div className="cms-main"><div id="overview" className="cms-heading"><div><p>DEVELOPMENT WORKSPACE</p><h1>Dashboard</h1><span>{user.email} · {user.role}</span></div><span className="cms-status">Local database connected</span></div><div className="cms-stat-grid"><div><strong>{drafts.length}</strong><span>Product drafts</span></div><div><strong>{drafts.filter(p=>p.revision>1).length}</strong><span>Edited drafts</span></div><div><strong>Draft only</strong><span>Publishing disabled</span></div></div><p className="form-notice">Changes are stored in the local database. The public catalog is unchanged until a verified publishing workflow is connected. Do not enter customer data.</p><section id="products"><h2>Product management</h2>{query.saved&&<p role="status">Draft saved to database.</p>}{query.conflict&&<p role="alert">Draft not saved. Review field limits or reload the latest revision.</p>}<div className="cms-product-list">{drafts.map(p=><details key={p.slug} className="cms-product"><summary><span><b>{p.name}</b><small>{p.category} · {p.slug}</small></span><span>Revision {p.revision}</span></summary><form action="/api/admin/products" method="post" className="cms-product-form"><input type="hidden" name="slug" value={p.slug}/><input type="hidden" name="revision" value={p.revision}/><label>Product name<input name="name" defaultValue={p.name} maxLength={120} required/></label><label>Short description<input name="descriptor" defaultValue={p.descriptor} maxLength={240} required/></label><label>Product details<textarea name="note" defaultValue={p.note} rows={4} maxLength={3000} required/></label><button className="button button-green" type="submit">Save draft</button></form></details>)}</div></section><section className="cms-next"><h2>Upcoming modules</h2><p>Media, pages, publishing, inquiry management, theme, SEO and role administration are not connected yet.</p></section></div></main>
}
