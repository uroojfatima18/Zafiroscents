'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useCartStore } from '@frontend/store/cart'
import { formatPrice } from '@frontend/utils'

export function CartToast() {
  const toast = useCartStore((s) => s.toast)
  const dismissToast = useCartStore((s) => s.dismissToast)
  const openDrawer = useCartStore((s) => s.openDrawer)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => {
      dismissToast()
    }, 3800)
    return () => clearTimeout(timer)
  }, [toast, dismissToast])

  return (
    <div
      className="fixed bottom-5 right-5 z-[85] pointer-events-none max-w-[360px] w-[calc(100vw-2.5rem)]"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97, transition: { duration: 0.2 } }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="pointer-events-auto relative overflow-hidden rounded-xl bg-[#FDFBF7]/95 backdrop-blur-md border border-[var(--border-strong)] shadow-[0_20px_50px_-12px_rgba(35,16,8,0.28)] p-3.5"
          >
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-[#F5EBE1] flex-none border border-[var(--border)]">
                {toast.productImage ? (
                  <Image
                    src={toast.productImage}
                    alt={toast.productName}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#E8D7C7]" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#2B5449] font-semibold flex items-center gap-1">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Added to bag
                </p>
                <p className="font-display text-sm text-[#231008] truncate mt-0.5">
                  {toast.productName}
                </p>
                <p className="text-[11px] text-[var(--text-muted)] tabular-nums">
                  {toast.sizeMl} ml · {formatPrice(toast.price)}
                </p>
              </div>

              <div className="flex flex-col items-end gap-1.5 flex-none">
                <button
                  onClick={dismissToast}
                  aria-label="Dismiss notification"
                  className="text-[var(--text-muted)] hover:text-[#231008] p-1 cursor-pointer"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
                <button
                  onClick={openDrawer}
                  className="px-2.5 py-1 rounded-md bg-[#231008] hover:bg-[#C36F43] text-[#FBEFE6] text-[10px] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
                >
                  View Bag
                </button>
              </div>
            </div>

            {/* Subtle auto-dismiss progress bar */}
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 3.8, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C36F43] to-[#E29A73]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
