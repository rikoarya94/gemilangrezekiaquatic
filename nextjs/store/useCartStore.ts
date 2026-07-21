import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface LocalCartItem {
  fishId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string; // Optional: untuk menampilkan gambar ikan di keranjang
}

interface CartState {
  items: LocalCartItem[];
  addItem: (item: Omit<LocalCartItem, "quantity">) => void;
  removeItem: (fishId: string) => void;
  updateQuantity: (fishId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (newItem) =>
        set((state) => {
          // Cari apakah ikan sudah ada di keranjang
          const existingItem = state.items.find(
            (item) => item.fishId === newItem.fishId
          );
          if (existingItem) {
            // Jika sudah ada, tambahkan quantity-nya
            return {
              items: state.items.map((item) =>
                item.fishId === newItem.fishId
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }
          // Jika belum ada, masukkan sebagai item baru dengan quantity 1
          return { items: [...state.items, { ...newItem, quantity: 1 }] };
        }),

      updateQuantity: (fishId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.fishId === fishId ? { ...item, quantity } : item
          ),
        })),

      removeItem: (fishId) =>
        set((state) => ({
          items: state.items.filter((item) => item.fishId !== fishId),
        })),

      clearCart: () => set({ items: [] }),

      totalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      totalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },
    }),
    {
      name: "cart-storage", // nama key di localStorage
    }
  )
);
