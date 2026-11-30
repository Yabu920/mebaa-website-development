import 'server-only'
import { cache } from 'react'
import { headers } from 'next/headers'
import { products, publishedProducts } from '../content'
import { localCmsEnabled, openLocalCms } from './database'
import { localRequestAllowed } from './http'
import { readPublishedCatalog } from './catalog-db'

// Server-only public projection; no draft records, auth details or audit data.
export const loadPublicCatalog=cache(async()=>{
  if(!localCmsEnabled()||!localRequestAllowed((await headers()).get('host')))return publishedProducts
  const db=openLocalCms()
  try{return readPublishedCatalog(db,products)}finally{db.close()}
})
