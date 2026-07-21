import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products, type Product } from "../data/products";

export interface CartItem {
  productId: string;
  qty: number;
}

interface ShopState {
  cart: CartItem[];
  compare: string[];
  wishlist: string[];
  cartOpen: boolean;
  searchOpen: boolean;
  compareOpen: boolean;
  setCartOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  setCompareOpen: (v: boolean) => void;
  addToCart: (id: string, qty?: number) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleCompare: (id: string) => void;
  removeCompare: (id: string) => void;
  toggleWishlist: (id: string) => void;
  cartItems: { product: Product; qty: number }[];
  subtotal: number;
  cartCount: number;
  wishlistCount: number;
}

const Ctx = createContext<ShopState | null>(null);

const STORAGE = "gra-shop-v1";

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) {
        const p = JSON.parse(raw);
        if (Array.isArray(p.cart)) setCart(p.cart);
        if (Array.isArray(p.compare)) setCompare(p.compare);
        if (Array.isArray(p.wishlist)) setWishlist(p.wishlist);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE, JSON.stringify({ cart, compare, wishlist }));
  }, [cart, compare, wishlist]);

  const addToCart = (id: string, qty = 1) => {
    setCart((c) => {
      const ex = c.find((i) => i.productId === id);
      if (ex) return c.map((i) => (i.productId === id ? { ...i, qty: i.qty + qty } : i));
      return [...c, { productId: id, qty }];
    });
    setCartOpen(true);
  };
  const removeFromCart = (id: string) =>
    setCart((c) => c.filter((i) => i.productId !== id));
  const updateQty = (id: string, qty: number) =>
    setCart((c) =>
      qty <= 0
        ? c.filter((i) => i.productId !== id)
        : c.map((i) => (i.productId === id ? { ...i, qty } : i))
    );
  const clearCart = () => setCart([]);
  const toggleCompare = (id: string) =>
    setCompare((c) =>
      c.includes(id) ? c.filter((x) => x !== id) : c.length >= 3 ? c : [...c, id]
    );
  const removeCompare = (id: string) => setCompare((c) => c.filter((x) => x !== id));
  const toggleWishlist = (id: string) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  const cartItems = useMemo(
    () =>
      cart
        .map((i) => {
          const product = products.find((p) => p.id === i.productId);
          return product ? { product, qty: i.qty } : null;
        })
        .filter(Boolean) as { product: Product; qty: number }[],
    [cart]
  );

  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const wishlistCount = wishlist.length;

  const value: ShopState = {
    cart,
    compare,
    wishlist,
    cartOpen,
    searchOpen,
    compareOpen,
    setCartOpen,
    setSearchOpen,
    setCompareOpen,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    toggleCompare,
    removeCompare,
    toggleWishlist,
    cartItems,
    subtotal,
    cartCount,
    wishlistCount,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useShop() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useShop must be used inside ShopProvider");
  return v;
}
