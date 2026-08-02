'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/types/product';
import { createClient } from '@/lib/supabase/client';

interface WishlistStore {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  syncWithSupabase: () => Promise<void>;
}

export const useWishlist = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: async (product) => {
        const { items } = get();
        if (!items.find((i) => i.id === product.id)) {
          set({ items: [...items, product] });
          // Background sync
          const supabase = createClient();
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            try {
              await supabase.from('wishlist').insert({ user_id: session.user.id, product_id: product.id });
            } catch (err) {
              // ignore
            }
          }
        }
      },

      removeItem: async (productId) => {
        set((state) => ({ items: state.items.filter((i) => i.id !== productId) }));
        // Background sync
        const supabase = createClient();
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          try {
            await supabase.from('wishlist').delete().match({ user_id: session.user.id, product_id: productId });
          } catch (err) {
            // ignore
          }
        }
      },

      toggleItem: (product) => {
        const { isInWishlist, addItem, removeItem } = get();
        if (isInWishlist(product.id)) {
          removeItem(product.id);
        } else {
          addItem(product);
        }
      },

      isInWishlist: (productId) => {
        return get().items.some((i) => i.id === productId);
      },

      clearWishlist: () => set({ items: [] }),

      syncWithSupabase: async () => {
        const supabase = createClient();
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) {
          const userId = session.user.id;
          // Fetch remote wishlist
          let remoteWishlist = null;
          try {
            const { data } = await supabase
              .from('wishlist')
              .select('product_id')
              .eq('user_id', userId);
            remoteWishlist = data;
          } catch (err) {
            // ignore
          }

          const localItems = get().items;
          const remoteItemIds = remoteWishlist?.map(row => row.product_id) || [];

          // 1. For any item in local but not in remote, sync it up
          for (const localItem of localItems) {
            if (!remoteItemIds.includes(localItem.id)) {
              try {
                await supabase.from('wishlist').insert({ user_id: userId, product_id: localItem.id });
              } catch (err) {
                // ignore
              }
            }
          }

          // 2. Fetch missing remote products and add to local state
          const missingLocalIds = remoteItemIds.filter((id: string) => !localItems.some((i) => i.id === id));
          if (missingLocalIds.length > 0) {
            try {
              const { data: missingProducts } = await supabase
                .from('products')
                .select('*')
                .in('id', missingLocalIds);
                
              if (missingProducts && missingProducts.length > 0) {
                set((state) => ({ items: [...state.items, ...missingProducts] }));
              }
            } catch (err) {
              // ignore
            }
          }
        }
      }
    }),
    {
      name: 'hol-wishlist',
    }
  )
);
