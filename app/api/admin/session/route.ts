import { cookies } from 'next/headers'
import { authenticate, openLocalCms, revokeSession, SESSION_SECONDS } from '@/lib/cms/database'
import { COOKIE, sameOrigin, readForm, redirectLocal } from '@/lib/cms/http'
export const runtime='nodejs'
export async function POST(request:Request) {
  if(!sameOrigin(request))return new Response('Unavailable',{status:403})
  const form=await readForm(request)
  if(!form)return new Response('Invalid request',{status:400})
  try {
    const jar=await cookies(), db=openLocalCms()
    try {
      if(form.get('action')==='logout'){
        revokeSession(db,jar.get(COOKIE)?.value)
        jar.delete(COOKIE)
        return redirectLocal('/admin/login')
      }
      const email=form.get('email')??'',password=form.get('password')??''
      if(form.get('action')!=='login'||email.length>254||password.length>128)return redirectLocal('/admin/login?error=1')
      const token=authenticate(db,email,password)
      if(!token)return redirectLocal('/admin/login?error=1')
      revokeSession(db,jar.get(COOKIE)?.value)
      jar.set(COOKIE,token,{httpOnly:true,sameSite:'strict',secure:false,path:'/',maxAge:SESSION_SECONDS})
      return redirectLocal('/admin')
    } finally {db.close()}
  } catch {return redirectLocal('/admin/login?setup=1')}
}
