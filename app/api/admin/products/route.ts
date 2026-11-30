import { currentAdmin, sameOrigin, readForm, redirectLocal } from '@/lib/cms/http'
import { openLocalCms } from '@/lib/cms/database'
import { createProductDraft, saveProductDraft, changePublication, type PublicationAction } from '@/lib/cms/catalog-db'
export const runtime='nodejs'
export async function POST(request:Request){
  if(!sameOrigin(request))return new Response('Unavailable',{status:403})
  try {
    const user=await currentAdmin()
    if(!user)return new Response('Unauthorized',{status:401})
    const form=await readForm(request)
    if(!form)return new Response('Invalid request',{status:400})
    const action=form.get('action')??'save',slug=form.get('slug')??'',revision=Number(form.get('revision'))
    const fields={slug,revision,name:form.get('name')??'',category:form.get('category')??'',descriptor:form.get('descriptor')??'',note:form.get('note')??''}
    const db=openLocalCms()
    try{
      let ok=false
      if(action==='create')ok=createProductDraft(db,user,fields)
      else if(action==='save')ok=saveProductDraft(db,user,fields)
      else if(['publish','unpublish','archive','restore'].includes(action)){
        if(user.role!=='owner')return new Response('Forbidden',{status:403})
        ok=changePublication(db,user,slug,revision,action as PublicationAction)
      }else return new Response('Invalid action',{status:400})
      return redirectLocal(ok?'/admin?saved='+action+'#products':'/admin?conflict=1#products')
    }finally{db.close()}
  }catch{return new Response('CMS unavailable',{status:503})}
}
