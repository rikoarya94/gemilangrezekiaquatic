"use client";

import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";

export function CartBadge({ initialCount }: { initialCount: number }) {
  const { items } = useCartStore();
  const { status } = useSession();
  const [mounted, setMounted] = useState(false);

  // Mencegah error hydration mismatch antara server dan client
  useEffect(() => {
    setMounted(true);
  }, []);

  // Jika user login, gunakan jumlah dari database.
  // Jika user belum login, gunakan jumlah dari Zustand (local storage).
  const displayCount = status === "authenticated" ? initialCount : items.length;

  return (
    <Link href="/cart" className="relative hover:text-blue-600 flex items-center">
      <ShoppingCart className="w-6 h-6" />
      {mounted && displayCount > 0 && (
        <span className="absolute -top-2 -right-3 bg-red-500 text-foreground text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-sm">
          {displayCount}
        </span>
      )}
    </Link>
  );
}
