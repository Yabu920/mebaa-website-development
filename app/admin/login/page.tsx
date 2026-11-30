import Link from 'next/link'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { BrandMark } from '@/components/site'
import { currentAdmin, localRequestAllowed } from '@/lib/cms/http'
export const metadata:Metadata={title:'Admin sign in',robots:{index:false,follow:false}}
export const dynamic='force-dynamic'
export const runtime='nodejs'
export default async function Login({searchParams}:{searchParams:Promise<{error?:string;setup?:string}>}){
  const allowed=localRequestAllowed((await headers()).get('host'))
  let configured=false, signedIn=false
  if(allowed){try{signedIn=Boolean(await currentAdmin());configured=true}catch{}}
  // Redirect outside catch so Next's redirect signal is not swallowed.
  if(signedIn)redirect('/admin')
  const query=await searchParams
  return <main className="admin-login-page"><BrandMark compact className="admin-login-brand"/><section className="admin-login-card"><h1>Admin sign in</h1><p>MEBAA local CMS · Development only</p>
    {!configured?<p className="admin-login-warning">Local CMS is disabled or not initialized. Follow docs/LOCAL_CMS.md. No credentials are accepted.</p>:<form action="/api/admin/session" method="post" className="cms-login-form"><input type="hidden" name="action" value="login"/><label>Email address<input name="email" type="email" autoComplete="username" required maxLength={254}/></label><label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={128}/></label>{query.error&&<p role="alert" className="field-error">Sign in failed or too many attempts. Try again later.</p>}{query.setup&&<p role="alert">CMS unavailable. Check local setup.</p>}<button className="button button-green" type="submit">Sign in</button></form>}
    <Link href="/">Return to website</Link></section></main>
}
