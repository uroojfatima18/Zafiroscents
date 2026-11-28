'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { formatPrice } from '@frontend/utils'
import { useCartStore } from '@frontend/store/cart'
import { Badge } from '@/components/ui/Badge'
import type { QuickViewProduct } from './QuickViewModal'

interface ProductVariant {
  id: string
  sizeMl: number
  price: number
  compareAtPrice: number | null
  stock: number
}

export interface ProductCardProps {
  id: string
  slug: string
  name: string
  category: string
  description?: string
  images: string[]
  featured: boolean
  notesTop?: string[]
  notesHeart?: string[]
  notesBase?: string[]
  variants: ProductVariant[]
  index?: number
  onQuickView?: (product: QuickViewProduct) => void
}

export function ProductCard({
  id,
  slug,
  name,
  category,
  description,
  images,
  featured,
  notesTop,
  notesHeart,
  notesBase,
  variants,
  index = 0,
  onQuickView,
}: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem)
  const [added, setAdded] = useState(false)
  const [imgError, setImgError] = useState(false)

  // Default to lowest price variant
  const lowestVariant = variants.reduce((a, b) => (a.price < b.price ? a : b))
  const inStock = variants.some((v) => v.stock > 0)
  const imageUrl = images[0] || null

  const notesTeaser =
    notesHeart && notesHeart.length > 0
      ? notesHeart.slice(0, 2).join(' · ')
      : notesTop && notesTop.length > 0
        ? notesTop.slice(0, 2).join(' · ')
        : null

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!inStock) return
    addItem({
      productVariantId: lowestVariant.id,
      productId: id,
      productSlug: slug,
      productName: name,
      productImage: images[0] ?? '',
      sizeMl: lowestVariant.sizeMl,
      price: lowestVariant.price,
      quantity: 1,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onQuickView?.({
      id,
      slug,
      name,
      category,
      description,
      images,
      featured,
      notesTop,
      notesHeart,
      notesBase,
      variants,
    })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      <Link
        href={`/product/${slug}`}
        className="flex flex-col h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-xl"
        aria-label={`View ${name}`}
      >
        {/* Framed Portrait Image Card */}
        <div className="relative aspect-[3/4] bg-[#FDFBF7] rounded-xl overflow-hidden border border-[var(--border)] card-lift">
          {/* Top-left floating badges */}
          <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5">
            {featured && (
              <Badge
                label="Signature"
                variant="new"
                className="backdrop-blur-md bg-[#231008]/85 text-[#FBEFE6] px-2.5 py-1 rounded-full tracking-[0.18em] text-[9px]"
              />
            )}
            {!inStock && (
              <Badge
                label="Sold Out"
                variant="low-stock"
                className="backdrop-blur-md rounded-full px-2.5 py-1 text-[9px]"
              />
            )}
            {lowestVariant.compareAtPrice && lowestVariant.compareAtPrice > lowestVariant.price && (
              <Badge
                label="Offer"
                variant="sale"
                className="rounded-full px-2.5 py-1 text-[9px]"
              />
            )}
          </div>

          {/* Top-right Quick View Icon Button */}
          {onQuickView && (
            <button
              type="button"
              onClick={handleQuickView}
              aria-label={`Quick view ${name}`}
              title="Quick view"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#FDFBF7]/90 backdrop-blur-md border border-white/80 text-[#231008] hover:bg-[#231008] hover:text-[#FBEFE6] flex items-center justify-center shadow-sm opacity-100 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 focus-visible:opacity-100 transition-all duration-300 cursor-pointer"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          )}

          {/* Product Photograph */}
          {imageUrl && !imgError ? (
            <Image
              src={imageUrl}
              alt={name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              onError={() => setImgError(true)}
            />
          ) : (
            <CssBottle category={category} />
          )}

          {/* Soft Warm Hover Gradient Veil */}
          <div
            className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#1E120D]/55 via-[#1E120D]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-350 pointer-events-none z-10"
            aria-hidden="true"
          />

          {/* Quick Add Slide-Up Bar */}
          <div className="absolute inset-x-0 bottom-0 p-3 z-20 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!inStock}
              aria-label={`Add ${name} to bag`}
              className={`btn-sheen w-full py-2.5 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] rounded-lg transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E29A73] ${
                added
                  ? 'bg-[#2B5449] text-[#FDFBF7]'
                  : 'bg-[#FDFBF7]/95 text-[#231008] hover:bg-[#231008] hover:text-[#FBEFE6] backdrop-blur-md'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {added ? (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Added
                </>
              ) : inStock ? (
                <>
                  <span>Add to Bag</span>
                  <span className="opacity-65">· {lowestVariant.sizeMl}ml</span>
                </>
              ) : (
                'Sold Out'
              )}
            </button>
          </div>
        </div>

        {/* Editorial Info Block */}
        <div className="pt-4 pb-1 px-1 flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent)] font-semibold">
              {category}
            </p>
            <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {variants.length > 1 ? `${variants.length} sizes` : `${lowestVariant.sizeMl} ml`}
            </span>
          </div>

          <h3 className="font-display text-lg text-[#231008] group-hover:text-[var(--accent)] transition-colors duration-200 leading-snug">
            {name}
          </h3>

          {notesTeaser && (
            <p className="text-xs text-[var(--text-muted)] truncate">
              {notesTeaser}
            </p>
          )}

          <div className="flex items-baseline justify-between gap-2 pt-1">
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-medium text-[#231008] tabular-nums">
                {formatPrice(lowestVariant.price)}
              </span>
              {lowestVariant.compareAtPrice && lowestVariant.compareAtPrice > lowestVariant.price && (
                <span className="text-xs text-[var(--text-muted)] line-through tabular-nums">
                  {formatPrice(lowestVariant.compareAtPrice)}
                </span>
              )}
            </div>

            {/* Mobile-friendly subtle add button */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!inStock}
              aria-label={`Quick add ${name}`}
              className="sm:hidden text-[10px] uppercase tracking-[0.15em] font-semibold text-[var(--accent)] hover:text-[#231008] py-1 px-2 rounded-md border border-[var(--border-strong)] bg-white/70"
            >
              {added ? 'Added' : '+ Bag'}
            </button>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

// CSS fallback bottle when no product image is available
function CssBottle({ category }: { category: string }) {
  const colors: Record<string, { body: string; cap: string; liquid: string }> = {
    men: { body: 'rgba(201,163,86,0.15)', cap: '#C9A356', liquid: 'rgba(201,163,86,0.4)' },
    women: { body: 'rgba(122,31,43,0.12)', cap: '#7A1F2B', liquid: 'rgba(122,31,43,0.35)' },
    unisex: { body: 'rgba(31,92,78,0.12)', cap: '#1F5C4E', liquid: 'rgba(31,92,78,0.35)' },
  }
  const c = colors[category] ?? colors.unisex

  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <div className="flex flex-col items-center" style={{ width: 80 }}>
        <div
          style={{
            width: 28,
            height: 14,
            background: c.cap,
            borderRadius: '3px 3px 0 0',
            marginBottom: 2,
          }}
        />
        <div
          style={{
            width: 18,
            height: 20,
            background: `linear-gradient(180deg, ${c.cap} 0%, ${c.body} 100%)`,
            borderRadius: 2,
          }}
        />
        <div
          style={{
            width: 60,
            height: 96,
            background: c.body,
            border: `1.5px solid ${c.cap}30`,
            borderRadius: '6px 6px 10px 10px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '55%',
              background: c.liquid,
              borderRadius: '0 0 8px 8px',
            }}
          />
        </div>
      </div>
    </div>
  )
}
