"use client";

import { useEffect, useRef } from "react";
import { useCartStore } from "@/store/useCartStore";
import { mergeCartAction } from "@/app/actions/cart";

export function useSyncCart(userId: string | undefined) {
  const localItems = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  // Menggunakan useRef untuk mencegah masalah panggilan ganda pada mode StrictMode React
  const hasSynced = useRef(false);

  useEffect(() => {
    async function sync() {
      // Jangan jalankan jika tidak ada user, keranjang kosong, atau sedang disinkronisasi
      if (!userId || localItems.length === 0 || hasSynced.current) return;

      hasSynced.current = true;

      try {
        // Daripada mengirim secara paralel (Promise.all) untuk setiap barang,
        // menggunakan mergeCartAction yang kita buat sebelumnya JAUH LEBIH EFISIEN
        // karena hanya memanggil database sekali dengan operasi `createMany` massal.
        const result = await mergeCartAction(localItems);

        if (result.success) {
          // Bersihkan keranjang lokal di Zustand setelah berhasil disinkronkan
          clearCart();
        } else {
          // Izinkan mencoba lagi jika gagal
          hasSynced.current = false;
        }
      } catch (error) {
        console.error("Sinkronisasi keranjang gagal:", error);
        hasSynced.current = false;
      }
    }

    sync();
  }, [userId, localItems, clearCart]);
}
