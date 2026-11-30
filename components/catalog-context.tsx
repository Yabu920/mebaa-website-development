'use client'
import { createContext, useContext, type ReactNode } from 'react'
import { publishedProducts, type Product } from '@/lib/content'
const CatalogContext=createContext<readonly Product[]>(publishedProducts)
export function CatalogProvider({products,children}:{products:readonly Product[];children:ReactNode}){
  return <CatalogContext.Provider value={products}>{children}</CatalogContext.Provider>
}
export function usePublicCatalog(){return useContext(CatalogContext)}
