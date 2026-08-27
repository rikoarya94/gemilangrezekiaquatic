"use client";

import { useCartStore } from "@/store/useCartStore";
import { useEffect, useState, useTransition, useRef } from "react";
import { mergeCartAction, removeFromCart, updateCartItemQuantity } from "@/app/actions/cart";
import { checkoutCart } from "@/app/actions/payment";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { formatIDR } from "@/data/static-content";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };
const SHIPPING = 2_500_000;
const QUARANTINE = 1_500_000;

export interface CartClientProps {
  userId?: string;
  serverItems: {
    id: string; 
    quantity: number;
    fish: {
      id: string;
      code: string;
      name: string | null;
      price: number;
      stock: number;
      images: { url: string }[];
    }
  }[];
}

export function CartClient({ userId, serverItems }: CartClientProps) {
  const { items: localItems, removeItem, clearCart, updateQuantity } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const isSyncingRef = useRef(false);
  const [isPending, startTransition] = useTransition();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    async function syncCart() {
      if (userId && localItems.length > 0 && !isSyncingRef.current) {
        isSyncingRef.current = true;
        const itemsToSync = localItems.map((item) => ({ fishId: item.fishId, quantity: item.quantity }));
        const res = await mergeCartAction(itemsToSync);
        if (res.success) {
          clearCart();
          router.refresh();
        }
        isSyncingRef.current = false;
      }
    }
    syncCart();
  }, [userId, localItems, clearCart, router]);

  if (!mounted) return null; 

  const displayItems = userId ? serverItems.map(item => ({
    id: item.id, 
    fishId: item.fish.id,
    name: item.fish.name || item.fish.code,
    code: item.fish.code,
    price: item.fish.price,
    image: item.fish.images[0]?.url || "",
    quantity: item.quantity,
    stock: item.fish.stock,
  })) : localItems.map(item => ({
    id: item.fishId, 
    fishId: item.fishId,
    name: item.name,
    code: item.fishId,
    price: item.price,
    image: item.image || "",
    quantity: item.quantity,
    stock: 99,
  }));

  const cartTotal = displayItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalUniqueItems = displayItems.length;

  const handleRemove = (id: string, fishId: string) => {
    if (userId) {
      startTransition(async () => {
        await removeFromCart(id);
      });
    } else {
      removeItem(fishId);
    }
  };

  const handleUpdateQuantity = (id: string, fishId: string, newQty: number, maxStock: number) => {
    if (newQty < 1 || newQty > maxStock) return;
    
    if (userId) {
      startTransition(async () => {
        await updateCartItemQuantity(id, newQty);
      });
    } else {
      updateQuantity(fishId, newQty);
    }
  };

  const handleClear = () => {
    if (!userId) {
      clearCart();
    } else {
      displayItems.forEach(item => {
        startTransition(async () => {
          await removeFromCart(item.id);
        });
      });
    }
  };

  const handleCheckoutClick = () => {
    if (!userId) {
      router.push("/login?callbackUrl=/cart");
      return;
    }
    setShowConfirmModal(true);
  };

  const confirmCheckout = () => {
    setIsCheckingOut(true);
    startTransition(async () => {
      const res = await checkoutCart();
      if (res.url) {
        window.location.href = res.url;
      } else if (res.error) {
        alert(res.error);
        setIsCheckingOut(false);
        setShowConfirmModal(false);
      }
    });
  };

  return (
    <div className="bg-background text-foreground transition-colors duration-500 min-h-screen pt-32 pb-32">
      <div className="max-w-350 mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
          className="flex flex-col gap-4 mb-16"
        >
          <div className="flex items-center gap-3">
            <span className="w-10 h-px bg-primary/40" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">
              Collector Vault · Private Reservation
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-light leading-[1.05] tracking-tight">
            Your Specimen Vault
          </h1>
          <p className="text-sm leading-relaxed font-light max-w-2xl text-foreground transition-colors duration-500/55">
            {totalUniqueItems > 0
              ? `${totalUniqueItems} living masterpiece${totalUniqueItems > 1 ? "s" : ""} reserved under your name.`
              : "A private ledger of the rare specimens you intend to acquire."}
          </p>
        </motion.div>

        {displayItems.length === 0 ? (
          <EmptyVault />
        ) : (
          <div className="grid lg:grid-cols-12 gap-12">
            <section className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
              {displayItems.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: idx * 0.05 }}
                  className="group relative flex gap-6 p-5 border bg-background transition-colors duration-500/40 border-border/[0.07] backdrop-blur-xl"
                >
                  <div className="relative w-32 h-40 shrink-0 overflow-hidden border border-border/[0.07]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-zinc-900" />
                    )}
                    <span className="absolute top-2 left-2 px-2 py-1 bg-background transition-colors duration-500/55 text-[8px] tracking-[0.3em] uppercase text-primary">
                      {item.code}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col gap-3 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-[9px] tracking-[0.3em] uppercase text-primary/80">
                          Certified Specimen
                        </span>
                        <Link href={`/products/${item.code}`}>
                          <h3 className="font-display text-xl leading-tight hover:text-primary transition-colors">{item.name}</h3>
                        </Link>
                      </div>
                      <button
                        onClick={() => handleRemove(item.id, item.fishId)}
                        disabled={isPending}
                        className="opacity-50 hover:opacity-100 text-primary transition-opacity disabled:opacity-30"
                        aria-label="Remove specimen"
                      >
                        <Trash2 size={14} strokeWidth={1.2} />
                      </button>
                    </div>

                    <div className="flex items-end justify-between mt-auto">
                      <div className="flex items-center border border-border/[0.07]">
                        <button
                          onClick={() => handleUpdateQuantity(item.id, item.fishId, item.quantity - 1, item.stock)}
                          disabled={item.quantity <= 1 || isPending}
                          className="w-9 h-9 flex items-center justify-center text-foreground transition-colors duration-500/55 hover:text-primary transition-colors disabled:opacity-30"
                        >
                          <Minus size={12} strokeWidth={1.2} />
                        </button>
                        <span className="w-10 text-center text-xs">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(item.id, item.fishId, item.quantity + 1, item.stock)}
                          disabled={item.quantity >= item.stock || isPending}
                          className="w-9 h-9 flex items-center justify-center text-foreground transition-colors duration-500/55 hover:text-primary transition-colors disabled:opacity-30"
                        >
                          <Plus size={12} strokeWidth={1.2} />
                        </button>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[9px] tracking-[0.3em] uppercase text-foreground transition-colors duration-500/55">Subtotal</span>
                        <span className="font-display text-lg font-light text-primary">
                          {formatIDR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}

              <button
                onClick={handleClear}
                disabled={isPending}
                className="self-start text-[10px] tracking-[0.3em] uppercase text-foreground transition-colors duration-500/55 hover:text-primary transition-colors disabled:opacity-30"
              >
                Clear Vault
              </button>
            </section>

            <aside className="lg:col-span-5 xl:col-span-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring, delay: 0.15 }}
                className="sticky top-28 p-8 border bg-background transition-colors duration-500/40 border-border/[0.07] backdrop-blur-2xl flex flex-col gap-6"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-px bg-primary/40" />
                  <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">
                    Reservation Summary
                  </span>
                </div>

                <div className="flex flex-col gap-3 text-sm font-light">
                  <Row label="Subtotal" value={formatIDR(cartTotal)} />
                  <Row label="Quarantine Handling" value={formatIDR(QUARANTINE)} />
                  <Row label="Secure Climate Shipping" value={formatIDR(SHIPPING)} />
                  <Row label="Tax (10%)" value={formatIDR(cartTotal * 0.1)} />
                </div>

                <div className="pt-5 border-t border-border flex items-baseline justify-between">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-primary/80">Grand Total</span>
                  <span className="font-display text-2xl font-light text-primary">
                    {formatIDR(cartTotal + SHIPPING + QUARANTINE + cartTotal * 0.1)}
                  </span>
                </div>

                <button
                  onClick={handleCheckoutClick}
                  disabled={isPending || isCheckingOut}
                  className="group relative overflow-hidden h-14 border flex items-center justify-center gap-3 text-[11px] tracking-[0.3em] uppercase transition-all duration-500 border-primary/40 bg-primary/4 text-primary hover:bg-primary/8"
                >
                  {isCheckingOut ? "Processing..." : "Secure This Specimen"}
                  {!isCheckingOut && <ArrowRight size={14} strokeWidth={1.2} className="transition-transform group-hover:translate-x-1" />}
                </button>

                <div className="flex items-start gap-3 pt-4 border-t border-border">
                  <ShieldCheck size={16} strokeWidth={1.2} className="text-primary mt-0.5 shrink-0" />
                  <p className="text-[11px] leading-relaxed font-light text-foreground transition-colors duration-500/55">
                    Concierge escort, six-week quarantine matrix, and DNA-verified provenance included with every reservation.
                  </p>
                </div>
              </motion.div>
            </aside>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background transition-colors duration-500/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-background transition-colors duration-500 border border-primary/20 p-8 flex flex-col gap-6"
          >
            <h3 className="font-display text-2xl text-primary">Confirm Reservation</h3>
            <p className="text-sm font-light text-foreground transition-colors duration-500/70">
              Are you sure you want to secure these specimens? This will create a secure Xendit invoice for your acquisition.
            </p>
            <div className="flex gap-4 mt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                disabled={isCheckingOut}
                className="flex-1 py-3 text-[10px] tracking-[0.2em] uppercase border border-border text-foreground transition-colors duration-500/70 hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmCheckout}
                disabled={isCheckingOut}
                className="flex-1 py-3 text-[10px] tracking-[0.2em] uppercase bg-primary text-black font-semibold hover:bg-primary transition-colors flex items-center justify-center"
              >
                {isCheckingOut ? "Processing..." : "Yes, Secure It"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs tracking-wide text-foreground transition-colors duration-500/55">{label}</span>
      <span className="text-xs">{value}</span>
    </div>
  );
}

function EmptyVault() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={spring}
      className="flex flex-col items-center justify-center text-center py-32 gap-8"
    >
      <div className="relative">
        <div className="absolute inset-0 rounded-full blur-3xl bg-primary/10" />
        <div className="relative w-32 h-32 rounded-full border border-primary/20 flex items-center justify-center">
          <Sparkles size={28} strokeWidth={1} className="text-primary" />
        </div>
      </div>
      <div className="flex flex-col gap-3 max-w-md">
        <h2 className="font-display text-3xl font-light tracking-tight">
          Your private collection vault is currently empty.
        </h2>
        <p className="text-sm leading-relaxed font-light text-foreground transition-colors duration-500/55">
          Step into the gallery and reserve a living masterpiece, hand-selected from our private bloodlines.
        </p>
      </div>
      <Link
        href="/products"
        className="group h-12 px-8 border flex items-center gap-3 text-[10px] tracking-[0.35em] uppercase transition-all duration-500 border-primary/40 text-primary hover:bg-primary/6"
      >
        Explore Rare Specimens
        <ArrowRight size={13} strokeWidth={1.2} className="transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}
