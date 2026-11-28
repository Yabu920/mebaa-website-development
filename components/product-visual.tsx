export type ProductVisualVariant = 'main' | 'catalog' | 'related' | 'thumbnail'

export function ProductVisual({ color, number, variant, label }: { color: string; number: number; variant: ProductVisualVariant; label: string }) {
  return <div className={`product-art product-art-${variant} product-art-${number}`} style={{ '--spice': color } as React.CSSProperties} role="img" aria-label={label}><span className="bowl-shadow" /><span className="spice-pile" /><span className="product-leaf" /></div>
}
