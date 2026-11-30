import 'server-only'
import { cookies, headers } from 'next/headers'
import { openLocalCms, localCmsEnabled, getSession } from './database'
export const COOKIE = 'mebaa_local_session'
// Deliberately loopback-only. No remote/production authentication in this milestone.
const LOCAL_HOSTS = new Set(['127.0.0.1:3000','localhost:3000'])
export function localRequestAllowed(host: string|null) { return localCmsEnabled() && !!host && LOCAL_HOSTS.has(host) }
export function sameOrigin(request: Request) {
  const host=request.headers.get('host')
  return localRequestAllowed(host) && request.headers.get('origin') === 'http://'+host
}
export async function readForm(request:Request,maxBytes=16384): Promise<URLSearchParams|null> {
  if(!request.headers.get('content-type')?.toLowerCase().startsWith('application/x-www-form-urlencoded')) return null
  if(!request.body)return null
  const reader=request.body.getReader(), chunks:Uint8Array[]=[]
  let size=0
  try {
    while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>maxBytes){await reader.cancel();return null}chunks.push(value)}
    return new URLSearchParams(Buffer.concat(chunks).toString('utf8'))
  } catch {return null} finally {reader.releaseLock()}
}
export const redirectLocal = (path:string) => new Response(null,{status:303,headers:{Location:path,'Cache-Control':'no-store'}})
export async function currentAdmin() {
  if(!localRequestAllowed((await headers()).get('host')))return null
  const token=(await cookies()).get(COOKIE)?.value
  const db=openLocalCms()
  try{return getSession(db,token)}finally{db.close()}
}
