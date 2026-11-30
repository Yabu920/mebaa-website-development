import { currentAdmin, sameOrigin, readForm, redirectLocal } from '@/lib/cms/http'
import { openLocalCms, updateDraft } from '@/lib/cms/database'
export const runtime='nodejs'
export async function POST(request:Request){
  if(!sameOrigin(request))return new Response('Unavailable',{status:403})
  try {
    const user=await currentAdmin()
    if(!user)return new Response('Unauthorized',{status:401})
    const form=await readForm(request)
    if(!form)return new Response('Invalid request',{status:400})
    const db=openLocalCms()
    try {
      const ok=updateDraft(db,user,{slug:form.get('slug')??'',revision:Number(form.get('revision')),name:form.get('name')??'',descriptor:form.get('descriptor')??'',note:form.get('note')??''})
      return redirectLocal(ok?'/admin?saved=1':'/admin?conflict=1')
    } finally {db.close()}
  } catch {return new Response('CMS unavailable',{status:503})}
}
