'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, ProductVariant } from '@/types/product';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number, selectedScent?: string, selectedColor?: string) => void;
  removeItem: (productId: string, selectedScent?: string, selectedColor?: string) => void;
  updateQuantity: (productId: string, quantity: number, selectedScent?: string, selectedColor?: string) => void;
  clearCart: () => void;
  toggleDrawer: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, quantity = 1, selectedScent, selectedColor) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.product.id === product.id && i.selectedScent === selectedScent && i.selectedColor === selectedColor
          );
          
          if (existing) {
            const maxStock = product.stock;
            return {
              items: state.items.map((i) =>
                i.product.id === product.id && i.selectedScent === selectedScent && i.selectedColor === selectedColor
                  ? { ...i, quantity: Math.min(i.quantity + quantity, maxStock) }
                  : i
              ),
              isOpen: true,
            };
          }
          return { items: [...state.items, { product, quantity, selectedScent, selectedColor }], isOpen: true };
        });
      },

      removeItem: (productId, selectedScent, selectedColor) => {
        set((state) => ({ 
          items: state.items.filter((i) => !(i.product.id === productId && i.selectedScent === selectedScent && i.selectedColor === selectedColor)) 
        }));
      },

      updateQuantity: (productId, quantity, selectedScent, selectedColor) => {
        if (quantity <= 0) {
          get().removeItem(productId, selectedScent, selectedColor);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId && i.selectedScent === selectedScent && i.selectedColor === selectedColor
              ? { ...i, quantity } 
              : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      toggleDrawer: () => set((state) => ({ isOpen: !state.isOpen })),
      openDrawer: () => set({ isOpen: true }),
      closeDrawer: () => set({ isOpen: false }),

      getTotalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      getTotalPrice: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    }),
    {
      name: 'hol-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
);
