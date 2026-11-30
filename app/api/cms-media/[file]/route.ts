import { currentAdmin, localRequestAllowed } from '@/lib/cms/http'
import { openLocalCms } from '@/lib/cms/database'
import { parseRange, readMedia } from '@/lib/cms/media-db'
export const runtime='nodejs'
export const dynamic='force-dynamic'
export async function GET(request:Request,{params}:{params:Promise<{file:string}>}){
  if(!localRequestAllowed(request.headers.get('host')))return new Response(null,{status:404})
  const preview=new URL(request.url).searchParams.get('preview')==='1'
  try{
    if(preview&&!await currentAdmin())return new Response(null,{status:404})
    const {file}=await params,match=/^([a-f0-9-]{36})\.(png|jpg|webp|mp4|webm)$/.exec(file)
    if(!match)return new Response(null,{status:404})
    const db=openLocalCms()
    try{
      const media=readMedia(db,match[1],match[2],preview)
      if(!media)return new Response(null,{status:404})
      const headers:Record<string,string>={'Content-Type':media.mime,'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox",'Cache-Control':'private, no-store','Accept-Ranges':'bytes','Content-Disposition':'inline'}
      const range=request.headers.get('range'),bounds=parseRange(range,media.size)
      if(!bounds)return new Response(null,{status:416,headers:{...headers,'Content-Range':'bytes */'+media.size}})
      const [start,end]=bounds
      headers['Content-Length']=String(end-start+1)
      if(range)headers['Content-Range']='bytes '+start+'-'+end+'/'+media.size
      return new Response(new Uint8Array(media.bytes.subarray(start,end+1)),{status:range?206:200,headers})
    }finally{db.close()}
  }catch{return new Response(null,{status:404})}
}
