'use client'
import { useEffect,useState } from 'react'
import type { MediaAsset } from '@/lib/media'
import type { StoredMedia,MediaKind } from '@/lib/cms/media-db'
type Props={slug:string;revision:number;attached:StoredMedia[];library:StoredMedia[];originalPhoto?:MediaAsset}
const previewPath=(m:StoredMedia)=>'/api/cms-media/'+m.id+'.'+m.ext+'?preview=1'
function Upload({slug,revision,kind}:{slug:string;revision:number;kind:MediaKind}){
  const [file,setFile]=useState<File|null>(null),[url,setUrl]=useState('')
  useEffect(()=>{if(!file){setUrl('');return}const next=URL.createObjectURL(file);setUrl(next);return()=>URL.revokeObjectURL(next)},[file])
  const image=kind==='image',limit=(image?8:20)*1024*1024
  const valid=!!file&&file.size>0&&file.size<=limit
  return <form action="/api/admin/media" method="post" encType="multipart/form-data" className="cms-media-form">
    <input type="hidden" name="slug" value={slug}/><input type="hidden" name="revision" value={revision}/><input type="hidden" name="kind" value={kind}/><input type="hidden" name="action" value="upload"/>
    <label>{image?'Choose photo from computer':'Choose video from computer'}<input type="file" name="file" accept={image?'image/png,image/jpeg,image/webp':'video/mp4,video/webm'} required onChange={e=>setFile(e.target.files?.[0]??null)}/></label>
    <small>{image?'PNG, JPG, WebP · max 8 MB':'MP4, WebM · max 20 MB'}</small>
    {file&&!valid&&<p role="alert">File exceeds the allowed size or is empty.</p>}
    {url&&valid&&(image?<img className="cms-media-preview" src={url} alt="Selected photo preview"/>:<video className="cms-media-preview" src={url} controls playsInline preload="metadata"/>)}
    <label>{image?'Image alt text':'Video title'}<input name="label" maxLength={180} required placeholder={image?'Describe what the photo shows':'Describe the video'}/></label>
    <label className="cms-media-rights"><input type="checkbox" name="rights" value="yes" required/> I have permission to use this file on the website.</label>
    <button className="button button-green" type="submit" disabled={!valid}>Upload {image?'photo':'video'} to draft</button>
  </form>
}
export function AdminProductMedia({slug,revision,attached,library,originalPhoto}:Props){
  return <section className="cms-media-section"><h3>Product media</h3><p>Upload or choose a saved file. Changes are private until you publish the saved revision. One replacement photo and one video per product.</p>
    <div className="cms-media-grid">{(['image','video'] as const).map(kind=>{
      const current=attached.find(m=>m.kind===kind),choices=library.filter(m=>m.kind===kind)
      return <div key={kind} className="cms-media-slot"><h4>{kind==='image'?'Product photo':'Product video'}</h4>
        {!current&&kind==='image'&&originalPhoto&&<div className="cms-media-current"><img loading="lazy" className="cms-media-preview" src={originalPhoto.src} alt={originalPhoto.alt}/><small>Original product photo · upload to replace</small></div>}
        {current&&<><div className="cms-media-current">{kind==='image'?<img className="cms-media-preview" src={previewPath(current)} alt={current.label}/>:<video className="cms-media-preview" controls preload="metadata" src={previewPath(current)}/>}<small>{current.label}</small></div><form action="/api/admin/media" method="post" encType="multipart/form-data"><input type="hidden" name="slug" value={slug}/><input type="hidden" name="revision" value={revision}/><input type="hidden" name="kind" value={kind}/><button className="button button-outline" name="action" value="remove">Remove from draft</button></form></>}
        <Upload slug={slug} revision={revision} kind={kind}/>
        {choices.length>0&&<form action="/api/admin/media" method="post" encType="multipart/form-data" className="cms-media-form"><input type="hidden" name="slug" value={slug}/><input type="hidden" name="revision" value={revision}/><input type="hidden" name="kind" value={kind}/><label>Choose from media library<select name="mediaId" required defaultValue=""><option value="" disabled>Select file</option>{choices.map(m=><option key={m.id} value={m.id}>{m.label} ({m.ext})</option>)}</select></label><button type="submit" name="action" value="attach" className="button button-outline">Attach saved file</button></form>}
      </div>
    })}</div></section>
}
