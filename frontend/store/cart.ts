'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  productVariantId: string
  productId: string
  productSlug: string
  productName: string
  productImage: string
  sizeMl: number
  price: number
  quantity: number
}

export interface CartToastPayload {
  id: number
  productName: string
  productImage: string
  sizeMl: number
  price: number
  quantity: number
}

interface CartStore {
  items: CartItem[]
  isDrawerOpen: boolean
  toast: CartToastPayload | null
  openDrawer: () => void
  closeDrawer: () => void
  toggleDrawer: () => void
  dismissToast: () => void
  addItem: (item: CartItem, options?: { openDrawer?: boolean; showToast?: boolean }) => void
  removeItem: (productVariantId: string) => void
  updateQuantity: (productVariantId: string, quantity: number) => void
  clearCart: () => void
  totalItems: () => number
  totalPrice: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,
      toast: null,

      openDrawer: () => set({ isDrawerOpen: true, toast: null }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen, toast: null })),
      dismissToast: () => set({ toast: null }),

      addItem: (newItem, options) => {
        const shouldOpenDrawer = options?.openDrawer ?? false
        const shouldShowToast = options?.showToast ?? !shouldOpenDrawer

        set((state) => {
          const existing = state.items.find(
            (i) => i.productVariantId === newItem.productVariantId,
          )
          const nextItems = existing
            ? state.items.map((i) =>
                i.productVariantId === newItem.productVariantId
                  ? { ...i, quantity: i.quantity + newItem.quantity }
                  : i,
              )
            : [...state.items, newItem]

          return {
            items: nextItems,
            isDrawerOpen: shouldOpenDrawer ? true : state.isDrawerOpen,
            toast: shouldShowToast
              ? {
                  id: Date.now(),
                  productName: newItem.productName,
                  productImage: newItem.productImage,
                  sizeMl: newItem.sizeMl,
                  price: newItem.price,
                  quantity: newItem.quantity,
                }
              : null,
          }
        })
      },

      removeItem: (productVariantId) => {
        set((state) => ({
          items: state.items.filter((i) => i.productVariantId !== productVariantId),
        }))
      },

      updateQuantity: (productVariantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productVariantId)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.productVariantId === productVariantId ? { ...i, quantity } : i,
          ),
        }))
      },

      clearCart: () => set({ items: [] }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      totalPrice: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    {
      name: 'zafiro-cart',
      partialize: (state) => ({ items: state.items }),
    },
  ),
)
