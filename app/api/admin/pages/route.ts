import { currentAdmin,sameOrigin,readForm,redirectLocal } from '@/lib/cms/http'
import { openLocalCms } from '@/lib/cms/database'
import { changePage } from '@/lib/cms/pages-db'
import { isPageKey } from '@/lib/page-content'
export const runtime='nodejs'
export async function POST(request:Request){
  if(!sameOrigin(request))return new Response('Unavailable',{status:403})
  try{
    const user=await currentAdmin()
    if(!user)return new Response('Unauthorized',{status:401})
    const form=await readForm(request,262144)
    if(!form)return new Response('Invalid request',{status:400})
    const key=form.get('page'),action=form.get('action')??'',revision=Number(form.get('revision'))
    if(!isPageKey(key)||!['save','publish','reset-live'].includes(action))return new Response('Invalid action',{status:400})
    if(action!=='save'&&user.role!=='owner')return new Response('Forbidden',{status:403})
    let input:unknown
    if(action==='save'){try{input=JSON.parse(form.get('content')??'')}catch{return redirectLocal('/admin/pages?page='+key+'&error=1')}}
    const db=openLocalCms()
    try{
      const ok=changePage(db,user,key,revision,action,input)
      return redirectLocal('/admin/pages?page='+key+(ok?'&saved='+action:'&error=1'))
    }finally{db.close()}
  }catch{return new Response('CMS unavailable',{status:503})}
}
