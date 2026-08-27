"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CustomerStore {
  // Search modal
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;

  // Compare list (max 3)
  compareDrawerOpen: boolean;
  setCompareDrawerOpen: (v: boolean) => void;
  compare: string[];
  toggleCompare: (id: string) => void;
  removeCompare: (id: string) => void;
  setCompare: (ids: string[]) => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (id: string) => void;
}

export const useCustomerStore = create<CustomerStore>()(
  persist(
    (set) => ({
      // Search
      searchOpen: false,
      setSearchOpen: (v) => set({ searchOpen: v }),

      // Compare
      compareDrawerOpen: false,
      setCompareDrawerOpen: (v) => set({ compareDrawerOpen: v }),
      compare: [],
      toggleCompare: (id) =>
        set((s) => ({
          compare: s.compare.includes(id)
            ? s.compare.filter((x) => x !== id)
            : s.compare.length >= 3
              ? s.compare
              : [...s.compare, id],
        })),
      removeCompare: (id) =>
        set((s) => ({ compare: s.compare.filter((x) => x !== id) })),
      setCompare: (ids) => set({ compare: ids }),

      // Wishlist
      wishlist: [],
      toggleWishlist: (id) =>
        set((s) => ({
          wishlist: s.wishlist.includes(id)
            ? s.wishlist.filter((x) => x !== id)
            : [...s.wishlist, id],
        })),
    }),
    {
      name: "gra-customer-store",
      partialize: (s) => ({ compare: s.compare, wishlist: s.wishlist }),
    }
  )
);
