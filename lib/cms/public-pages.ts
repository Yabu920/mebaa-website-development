import 'server-only'
import { cache } from 'react'
import { headers } from 'next/headers'
import { existsSync } from 'node:fs'
import { databasePath,localCmsEnabled,openLocalCms } from './database'
import { localRequestAllowed } from './http'
import { getPublishedPage } from './pages-db'
import type { PageKey } from '../page-content'
export const loadPublicPage=cache(async(key:PageKey)=>{
  if(!localCmsEnabled()||!localRequestAllowed((await headers()).get('host'))||!existsSync(databasePath()))return null
  const db=openLocalCms()
  try{return getPublishedPage(db,key)}finally{db.close()}
})
