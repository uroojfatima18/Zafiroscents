'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { formatPrice } from '@frontend/utils'
import { useCartStore } from '@frontend/store/cart'
import { Badge } from '@/components/ui/Badge'

export interface QuickViewVariant {
  id: string
  sizeMl: number
  price: number
  compareAtPrice: number | null
  stock: number
}

export interface QuickViewProduct {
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
  variants: QuickViewVariant[]
}

interface QuickViewModalProps {
  product: QuickViewProduct | null
  onClose: () => void
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  return (
    <AnimatePresence>
      {product && product.variants.length > 0 && (
        <QuickViewDialog key={product.id} product={product} onClose={onClose} />
      )}
    </AnimatePresence>
  )
}

function QuickViewDialog({
  product,
  onClose,
}: {
  product: QuickViewProduct
  onClose: () => void
}) {
  const addItem = useCartStore((s) => s.addItem)
  const defaultVariant = [...product.variants].sort((a, b) => a.price - b.price)[0]
  const [selectedVariantId, setSelectedVariantId] = useState<string>(defaultVariant.id)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? defaultVariant

  const handleAdd = () => {
    addItem(
      {
        productVariantId: selectedVariant.id,
        productId: product.id,
        productSlug: product.slug,
        productName: product.name,
        productImage: product.images[0] ?? '',
        sizeMl: selectedVariant.sizeMl,
        price: selectedVariant.price,
        quantity,
      },
      { openDrawer: true },
    )
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#1E120D]/55 backdrop-blur-[4px]"
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10, transition: { duration: 0.18 } }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="relative z-10 w-full max-w-[820px] max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FDFBF7] border border-[var(--border-strong)] shadow-[0_32px_80px_-20px_rgba(30,18,13,0.45)] grid grid-cols-1 md:grid-cols-12"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/85 backdrop-blur-md border border-[var(--border)] hover:border-[var(--accent)] text-[#231008] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Left Product Image */}
        <div className="md:col-span-5 relative aspect-[4/5] md:aspect-auto md:min-h-[460px] bg-[#F5EBE1] overflow-hidden">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 360px"
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-sm text-[var(--text-muted)]">
              Zafiro Atelier
            </div>
          )}
          <div className="absolute top-4 left-4 flex flex-col gap-1.5">
            {product.featured && <Badge label="Signature" variant="new" />}
            {selectedVariant.stock <= 0 && <Badge label="Sold Out" variant="low-stock" />}
          </div>
        </div>

        {/* Right Product Details */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--accent)] font-semibold">
                {product.category} · Extrait de Parfum
              </p>
              <h2 className="font-display text-3xl text-[#231008] mt-1">
                {product.name}
              </h2>
              <div className="flex items-baseline gap-2.5 mt-2">
                <span className="font-display text-2xl text-[#231008] tabular-nums">
                  {formatPrice(selectedVariant.price)}
                </span>
                {selectedVariant.compareAtPrice &&
                  selectedVariant.compareAtPrice > selectedVariant.price && (
                    <span className="text-sm text-[var(--text-muted)] line-through tabular-nums">
                      {formatPrice(selectedVariant.compareAtPrice)}
                    </span>
                  )}
              </div>
            </div>

            {product.description && (
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {product.description}
              </p>
            )}

            {/* Olfactory Pyramid */}
            {(product.notesTop?.length || product.notesHeart?.length || product.notesBase?.length) && (
              <div className="rounded-xl bg-[#F5EBE1]/70 border border-[var(--border)] p-4 space-y-2.5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B4636] font-semibold">
                  Olfactory Architecture
                </p>
                <div className="space-y-2 text-xs">
                  {product.notesTop && product.notesTop.length > 0 && (
                    <div className="flex gap-2">
                      <span className="w-12 flex-none uppercase tracking-wider text-[10px] text-[var(--accent)] font-semibold pt-0.5">
                        Top
                      </span>
                      <span className="text-[#2D1F17]">{product.notesTop.join(' · ')}</span>
                    </div>
                  )}
                  {product.notesHeart && product.notesHeart.length > 0 && (
                    <div className="flex gap-2">
                      <span className="w-12 flex-none uppercase tracking-wider text-[10px] text-[var(--accent)] font-semibold pt-0.5">
                        Heart
                      </span>
                      <span className="text-[#2D1F17]">{product.notesHeart.join(' · ')}</span>
                    </div>
                  )}
                  {product.notesBase && product.notesBase.length > 0 && (
                    <div className="flex gap-2">
                      <span className="w-12 flex-none uppercase tracking-wider text-[10px] text-[var(--accent)] font-semibold pt-0.5">
                        Base
                      </span>
                      <span className="text-[#2D1F17]">{product.notesBase.join(' · ')}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Size Selector */}
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B4636] font-semibold">
                Select Flacon Size
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant.id
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      disabled={variant.stock <= 0}
                      className={`px-4 py-2.5 rounded-lg border text-xs font-medium transition-all cursor-pointer tabular-nums ${
                        active
                          ? 'bg-[#231008] text-[#FBEFE6] border-[#231008] shadow-xs'
                          : 'bg-white text-[#2D1F17] border-[var(--border-strong)] hover:border-[var(--accent)]'
                      } disabled:opacity-40 disabled:cursor-not-allowed`}
                    >
                      {variant.sizeMl} ml · {formatPrice(variant.price)}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3 pt-2 border-t border-[var(--border)]">
            <div className="flex items-center gap-3">
              {/* Quantity */}
              <div className="inline-flex items-center rounded-md border border-[var(--border-strong)] bg-white h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full flex items-center justify-center text-[#2D1F17] hover:bg-[#F5EBE1] transition-colors cursor-pointer rounded-l-md"
                >
                  −
                </button>
                <span className="w-9 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(selectedVariant.stock || 10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-full flex items-center justify-center text-[#2D1F17] hover:bg-[#F5EBE1] transition-colors cursor-pointer rounded-r-md"
                >
                  +
                </button>
              </div>

              {/* Add to Bag */}
              <button
                type="button"
                onClick={handleAdd}
                disabled={selectedVariant.stock <= 0}
                className="btn-sheen flex-1 h-12 px-6 rounded-md bg-[#231008] hover:bg-[#C36F43] disabled:opacity-50 text-[#FBEFE6] text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                {selectedVariant.stock > 0
                  ? `Add to Bag — ${formatPrice(selectedVariant.price * quantity)}`
                  : 'Sold Out'}
              </button>
            </div>

            <Link
              href={`/product/${product.slug}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
            >
              View Full Fragrance Dossier
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
