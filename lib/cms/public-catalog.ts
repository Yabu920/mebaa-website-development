import 'server-only'
import { cache } from 'react'
import { existsSync } from 'node:fs'
import { headers } from 'next/headers'
import { products, publishedProducts } from '../content'
import { databasePath, localCmsEnabled, openLocalCms } from './database'
import { localRequestAllowed } from './http'
import { readPublishedCatalog } from './catalog-db'

// Server-only public projection; no draft records, auth details or audit data.
export const loadPublicCatalog=cache(async()=>{
  if(!localCmsEnabled()||!localRequestAllowed((await headers()).get('host')))return publishedProducts
  // Before initial setup only, show the original catalog; database errors after setup are not silently ignored.
  if(!existsSync(databasePath()))return publishedProducts
  const db=openLocalCms()
  try{return readPublishedCatalog(db,products)}finally{db.close()}
})
