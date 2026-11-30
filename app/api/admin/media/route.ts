import { currentAdmin, sameOrigin, redirectLocal } from '@/lib/cms/http'
import { openLocalCms } from '@/lib/cms/database'
import { changeDraftMedia, VIDEO_LIMIT, type MediaKind } from '@/lib/cms/media-db'
export const runtime='nodejs'
export async function POST(request:Request){
  if(!sameOrigin(request))return new Response('Unavailable',{status:403})
  try{
    const user=await currentAdmin()
    if(!user)return new Response('Unauthorized',{status:401})
    const contentType=request.headers.get('content-type')??''
    if(!contentType.startsWith('multipart/form-data;')||!request.body)return new Response('Invalid form',{status:400})
    const reader=request.body.getReader(),chunks:Uint8Array[]=[]
    let size=0
    try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>VIDEO_LIMIT+65536){await reader.cancel();return redirectLocal('/admin?mediaError=1#products')}chunks.push(value)}}finally{reader.releaseLock()}
    const form=await new Response(new Uint8Array(Buffer.concat(chunks)),{headers:{'content-type':contentType}}).formData()
    const get=(key:string)=>{const value=form.get(key);return typeof value==='string'?value:''}
    const action=get('action'),kind=get('kind') as MediaKind,file=form.get('file')
    if(!['upload','attach','remove'].includes(action))return new Response('Invalid action',{status:400})
    if(action==='upload'&&(!file||typeof file==='string'||!file.size))return redirectLocal('/admin?mediaError=1#products')
    if(action==='upload'&&get('rights')!=='yes')return redirectLocal('/admin?mediaError=1#products')
    const bytes=action==='upload'&&file&&typeof file!=='string'?new Uint8Array(await file.arrayBuffer()):undefined
    const db=openLocalCms()
    try{
      const ok=changeDraftMedia(db,user,{slug:get('slug'),revision:Number(get('revision')),kind,label:get('label'),bytes,existingId:action==='attach'?get('mediaId'):undefined,remove:action==='remove'})
      return redirectLocal(ok?'/admin?saved=media#products':'/admin?mediaError=1#products')
    }finally{db.close()}
  }catch{return redirectLocal('/admin?mediaError=1#products')}
}
