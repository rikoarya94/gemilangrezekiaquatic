import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useShop } from "../store/shop";
import { formatIDR } from "../data/products";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };
const SHIPPING = 2_500_000;
const QUARANTINE = 1_500_000;

export function CartDrawer() {
  const { cartOpen, setCartOpen, cartItems, subtotal, updateQty, removeFromCart } = useShop();

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-[80]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={spring}
            className="fixed top-0 right-0 bottom-0 w-full max-w-[520px] bg-zinc-950/95 backdrop-blur-2xl border-l border-white/10 z-[81] flex flex-col"
          >
            <div className="flex items-center justify-between px-8 h-20 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-amber-300/40" />
                <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">
                  Collector Vault · Cart
                </span>
              </div>
              <button onClick={() => setCartOpen(false)} className="text-white/60 hover:text-white">
                <X size={18} strokeWidth={1.2} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-8">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                  <div className="w-16 h-16 rounded-full border border-amber-300/20 flex items-center justify-center">
                    <span className="text-amber-200/60 text-xs tracking-[0.3em]">∅</span>
                  </div>
                  <p className="text-sm text-white/50 font-light max-w-xs leading-relaxed">
                    Vault Anda menanti. Pilih spesimen dari koleksi untuk memulai reservasi.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setCartOpen(false)}
                    className="mt-4 text-[10px] tracking-[0.3em] uppercase text-amber-200 hover:text-amber-100"
                  >
                    Jelajahi Vault →
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col gap-6">
                  {cartItems.map(({ product, qty }) => (
                    <li
                      key={product.id}
                      className="flex gap-4 pb-6 border-b border-white/[0.05] last:border-0"
                    >
                      <div className="relative w-24 h-28 flex-shrink-0 overflow-hidden border border-white/10">
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                        <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-black/60 text-[7px] tracking-[0.25em] uppercase text-amber-200/90">
                          {product.rarity.split(" ")[0]}
                        </span>
                      </div>
                      <div className="flex-1 flex flex-col gap-2 min-w-0">
                        <div className="flex justify-between gap-2">
                          <h4 className="font-display text-sm text-white leading-tight truncate">
                            {product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(product.id)}
                            className="text-white/30 hover:text-amber-200"
                          >
                            <Trash2 size={13} strokeWidth={1.2} />
                          </button>
                        </div>
                        <span className="text-[9px] tracking-[0.3em] uppercase text-white/40">
                          {product.certificateType}
                        </span>
                        <div className="flex items-center justify-between mt-auto">
                          <div className="flex items-center border border-white/10">
                            <button
                              onClick={() => updateQty(product.id, qty - 1)}
                              className="w-7 h-7 flex items-center justify-center text-white/60 hover:text-amber-200"
                            >
                              <Minus size={11} strokeWidth={1.2} />
                            </button>
                            <span className="w-7 text-center text-xs text-white/90">{qty}</span>
                            <button
                              onClick={() => updateQty(product.id, qty + 1)}
                              className="w-7 h-7 flex items-center justify-center text-white/60 hover:text-amber-200"
                            >
                              <Plus size={11} strokeWidth={1.2} />
                            </button>
                          </div>
                          <span className="text-xs text-amber-100/90 font-light">
                            {formatIDR(product.price * qty)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-white/[0.06] px-8 py-6 flex flex-col gap-4">
                <div className="flex flex-col gap-2 text-xs text-white/60 font-light">
                  <div className="flex justify-between"><span>Subtotal</span><span>{formatIDR(subtotal)}</span></div>
                  <div className="flex justify-between"><span>Secure Climate Shipping</span><span>{formatIDR(SHIPPING)}</span></div>
                  <div className="flex justify-between"><span>Elite Quarantine Handling</span><span>{formatIDR(QUARANTINE)}</span></div>
                  <div className="flex justify-between pt-3 mt-1 border-t border-white/[0.05] text-white">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-amber-200/80">Reserve Total</span>
                    <span className="text-base text-amber-100 font-display">{formatIDR(subtotal + SHIPPING + QUARANTINE)}</span>
                  </div>
                </div>
                <Link
                  to="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="group relative overflow-hidden border border-amber-300/40 bg-amber-300/[0.04] h-14 flex items-center justify-center gap-3 text-[11px] tracking-[0.3em] uppercase text-amber-100"
                >
                  Secure This Specimen
                  <ArrowRight size={14} strokeWidth={1.2} />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
