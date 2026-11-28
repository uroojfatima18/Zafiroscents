'use client'

import { useEffect, useSyncExternalStore } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useCartStore } from '@frontend/store/cart'
import { formatPrice } from '@frontend/utils'

const FREE_SHIPPING_THRESHOLD = 5000
const emptySubscribe = () => () => {}

export function CartDrawer() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)
  const items = useCartStore((s) => s.items)
  const isOpen = useCartStore((s) => s.isDrawerOpen)
  const closeDrawer = useCartStore((s) => s.closeDrawer)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)

  // Close on Escape and lock body scroll while open
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, closeDrawer])

  if (!mounted) return null

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#1E120D]/45 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-[420px] h-full bg-[#FDFBF7] text-[#2D1F17] shadow-2xl flex flex-col border-l border-[var(--border)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--border)] bg-[#F5EBE1]/60">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[var(--accent)] font-semibold">
                  Zafiro Atelier
                </p>
                <h2 className="font-display text-xl text-[#231008] mt-0.5 flex items-baseline gap-2">
                  Your Bag
                  <span className="text-xs font-sans text-[var(--text-muted)] tabular-nums">
                    ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                  </span>
                </h2>
              </div>
              <button
                onClick={closeDrawer}
                aria-label="Close shopping bag"
                className="w-10 h-10 rounded-full border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[#F5EBE1] flex items-center justify-center text-[#2D1F17] transition-colors cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Complimentary Delivery Progress */}
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#FBF3EC] border-b border-[var(--border)]">
                <div className="flex items-center justify-between text-xs mb-2">
                  {remainingForFreeShipping > 0 ? (
                    <span className="text-[#6B4636]">
                      Add <strong className="font-semibold text-[#231008] tabular-nums">{formatPrice(remainingForFreeShipping)}</strong> more for complimentary delivery
                    </span>
                  ) : (
                    <span className="text-[#2B5449] font-medium flex items-center gap-1.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      Complimentary delivery unlocked
                    </span>
                  )}
                  <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                    {Math.round(shippingProgress)}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#E8D7C7] overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${shippingProgress}%` }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#D98B67] to-[#C36F43]"
                  />
                </div>
              </div>
            )}

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#F5EBE1] border border-[var(--border)] flex items-center justify-center text-[var(--accent)] mb-5">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl text-[#231008] mb-2">
                    Your bag is empty
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] max-w-[260px] leading-relaxed mb-7">
                    Discover artisanal extraites composed in small batches with rare botanicals.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeDrawer}
                    className="btn-sheen inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#231008] text-[#FBEFE6] hover:bg-[#3A1B10] text-xs uppercase tracking-[0.18em] font-semibold transition-all"
                  >
                    Explore Fragrances
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4" role="list">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.productVariantId}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
                        className="flex gap-4 p-3 rounded-xl bg-white border border-[var(--border)] shadow-xs"
                      >
                        <Link
                          href={`/product/${item.productSlug}`}
                          onClick={closeDrawer}
                          className="relative w-20 h-24 rounded-lg overflow-hidden bg-[#F5EBE1] flex-none"
                        >
                          {item.productImage ? (
                            <Image
                              src={item.productImage}
                              alt={item.productName}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[10px] text-[var(--text-muted)]">
                              Zafiro
                            </div>
                          )}
                        </Link>

                        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <Link
                                href={`/product/${item.productSlug}`}
                                onClick={closeDrawer}
                                className="font-display text-base text-[#231008] hover:text-[var(--accent)] transition-colors block truncate"
                              >
                                {item.productName}
                              </Link>
                              <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mt-0.5">
                                Extrait · {item.sizeMl} ml
                              </p>
                            </div>
                            <button
                              onClick={() => removeItem(item.productVariantId)}
                              aria-label={`Remove ${item.productName}`}
                              className="p-1.5 text-[var(--text-muted)] hover:text-[#6D2B1C] transition-colors cursor-pointer rounded-md"
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                              </svg>
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            {/* Stepper */}
                            <div className="inline-flex items-center rounded-md border border-[var(--border)] bg-[#FDFBF7]">
                              <button
                                onClick={() => updateQuantity(item.productVariantId, item.quantity - 1)}
                                aria-label={`Decrease quantity of ${item.productName}`}
                                className="w-7 h-7 flex items-center justify-center text-sm text-[#2D1F17] hover:bg-[#F5EBE1] transition-colors cursor-pointer rounded-l-md"
                              >
                                −
                              </button>
                              <span className="w-7 text-center text-xs font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.productVariantId, item.quantity + 1)}
                                aria-label={`Increase quantity of ${item.productName}`}
                                className="w-7 h-7 flex items-center justify-center text-sm text-[#2D1F17] hover:bg-[#F5EBE1] transition-colors cursor-pointer rounded-r-md"
                              >
                                +
                              </button>
                            </div>

                            <span className="text-sm font-medium text-[#231008] tabular-nums">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[var(--border)] bg-[#F5EBE1]/75 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>Shipping</span>
                    <span>
                      {remainingForFreeShipping === 0 ? 'Complimentary' : 'Calculated at checkout'}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-medium uppercase tracking-[0.14em] text-[#2D1F17]">
                      Subtotal
                    </span>
                    <span className="font-display text-2xl text-[#231008] tabular-nums">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  <Link
                    href="/checkout"
                    onClick={closeDrawer}
                    className="btn-sheen w-full py-3.5 px-6 rounded-md bg-[#231008] hover:bg-[#3A1B10] text-[#FBEFE6] text-xs uppercase tracking-[0.18em] font-semibold text-center transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    Proceed to Checkout
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link
                    href="/cart"
                    onClick={closeDrawer}
                    className="w-full py-2.5 px-4 rounded-md border border-[var(--border-strong)] hover:border-[var(--accent)] text-[#2D1F17] hover:text-[var(--accent)] text-[11px] uppercase tracking-[0.16em] font-medium text-center transition-colors"
                  >
                    View Full Bag
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
