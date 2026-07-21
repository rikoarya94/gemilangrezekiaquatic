import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { useCart } from "react-use-cart";
import { useTheme } from "../store/theme";
import { formatIDR } from "../data/products";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

const SHIPPING = 2_500_000;
const QUARANTINE = 1_500_000;

export default function CartPage() {
  useEffect(() => {
    document.title = "Collection Vault — Gemilang Rezeki Aquatic";
  }, []);

  const { theme } = useTheme();
  const isLight = theme === "light";
  const isEmerald = theme === "emerald";

  // useCart hook — react-use-cart
  const {
    items,
    isEmpty,
    totalUniqueItems,
    cartTotal,
    updateItemQuantity,
    removeItem,
    emptyCart,
  } = useCart();

  // Tokens — adapt to all 3 themes
  const bg = isLight
    ? "bg-[#f7f3ec] text-zinc-900"
    : isEmerald
    ? "bg-emerald-950 text-emerald-50"
    : "bg-black text-white";
  const muted = isLight ? "text-zinc-600" : isEmerald ? "text-emerald-100/70" : "text-white/55";
  const accent = isLight ? "text-amber-700" : isEmerald ? "text-emerald-200" : "text-amber-200";
  const accentSoft = isLight ? "text-amber-700/80" : isEmerald ? "text-emerald-300/80" : "text-amber-200/80";
  const border = isLight ? "border-black/[0.08]" : isEmerald ? "border-emerald-300/[0.08]" : "border-white/[0.07]";
  const subtle = isLight ? "border-black/[0.06]" : isEmerald ? "border-emerald-300/[0.05]" : "border-white/[0.05]";
  const panel = isLight
    ? "bg-white/60 border-black/[0.06]"
    : isEmerald
    ? "bg-emerald-900/40 border-emerald-300/[0.08]"
    : "bg-white/[0.02] border-white/[0.07]";
  const cta = isLight
    ? "border-amber-700/40 bg-amber-700/[0.06] text-amber-800 hover:bg-amber-700/[0.12]"
    : isEmerald
    ? "border-emerald-300/40 bg-emerald-300/[0.06] text-emerald-100 hover:bg-emerald-300/[0.12]"
    : "border-amber-300/40 bg-amber-300/[0.04] text-amber-100 hover:bg-amber-300/[0.08]";

  return (
    <main className={`min-h-screen pt-32 pb-32 transition-colors duration-700 ${bg}`}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Editorial header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
          className="flex flex-col gap-4 mb-16"
        >
          <div className="flex items-center gap-3">
            <span className={`w-10 h-px ${isLight ? "bg-amber-700/50" : isEmerald ? "bg-emerald-300/50" : "bg-amber-300/40"}`} />
            <span className={`text-[10px] tracking-[0.35em] uppercase ${accentSoft}`}>
              Collector Vault · Private Reservation
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-light leading-[1.05] tracking-tight">
            Your Specimen Vault
          </h1>
          <p className={`text-sm leading-relaxed font-light max-w-2xl ${muted}`}>
            {totalUniqueItems > 0
              ? `${totalUniqueItems} living masterpiece${totalUniqueItems > 1 ? "s" : ""} reserved under your name.`
              : "A private ledger of the rare specimens you intend to acquire."}
          </p>
        </motion.div>

        {isEmpty ? (
          <EmptyVault />
        ) : (
          <div className="grid lg:grid-cols-12 gap-12">
            {/* LEFT — specimen list */}
            <section className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
              {items.map((item: any, idx: number) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: idx * 0.05 }}
                  className={`group relative flex gap-6 p-5 border ${panel} backdrop-blur-xl`}
                >
                  <div className={`relative w-32 h-40 flex-shrink-0 overflow-hidden border ${border}`}>
                    <img
                      src={item.imageUrl || item.image}
                      alt={item.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {item.rarity && (
                      <span className="absolute top-2 left-2 px-2 py-1 bg-black/55 text-[8px] tracking-[0.3em] uppercase text-amber-200">
                        {String(item.rarity).split(" ")[0]}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col gap-3 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <span className={`text-[9px] tracking-[0.3em] uppercase ${accentSoft}`}>
                          {item.certificateType || "Certified Specimen"}
                        </span>
                        <h3 className="font-display text-xl leading-tight">{item.name}</h3>
                        <span className={`text-[10px] tracking-[0.25em] uppercase ${muted}`}>
                          {item.origin || "Private Origin"} {item.vaultId ? `· ${item.vaultId}` : ""}
                        </span>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className={`opacity-50 hover:opacity-100 ${accent} transition-opacity`}
                        aria-label="Remove specimen"
                      >
                        <Trash2 size={14} strokeWidth={1.2} />
                      </button>
                    </div>

                    <div className="flex items-end justify-between mt-auto">
                      <div className={`flex items-center border ${border}`}>
                        <button
                          onClick={() => updateItemQuantity(item.id, (item.quantity ?? 1) - 1)}
                          className={`w-9 h-9 flex items-center justify-center ${muted} hover:${accent} transition-colors`}
                          aria-label="Decrease"
                        >
                          <Minus size={12} strokeWidth={1.2} />
                        </button>
                        <span className="w-10 text-center text-xs">{item.quantity}</span>
                        <button
                          onClick={() => updateItemQuantity(item.id, (item.quantity ?? 1) + 1)}
                          className={`w-9 h-9 flex items-center justify-center ${muted} hover:${accent} transition-colors`}
                          aria-label="Increase"
                        >
                          <Plus size={12} strokeWidth={1.2} />
                        </button>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className={`text-[9px] tracking-[0.3em] uppercase ${muted}`}>Subtotal</span>
                        <span className={`font-display text-lg font-light ${accent}`}>
                          {formatIDR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}

              <button
                onClick={() => emptyCart()}
                className={`self-start text-[10px] tracking-[0.3em] uppercase ${muted} hover:${accent} transition-colors`}
              >
                Clear Vault
              </button>
            </section>

            {/* RIGHT — luxury order summary */}
            <aside className="lg:col-span-5 xl:col-span-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring, delay: 0.15 }}
                className={`sticky top-28 p-8 border ${panel} backdrop-blur-2xl flex flex-col gap-6`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-px ${isLight ? "bg-amber-700/50" : isEmerald ? "bg-emerald-300/50" : "bg-amber-300/40"}`} />
                  <span className={`text-[10px] tracking-[0.35em] uppercase ${accentSoft}`}>
                    Reservation Summary
                  </span>
                </div>

                <div className="flex flex-col gap-3 text-sm font-light">
                  <Row label="Subtotal" value={formatIDR(cartTotal)} muted={muted} />
                  <Row label="Quarantine Handling" value={formatIDR(QUARANTINE)} muted={muted} />
                  <Row label="Secure Climate Shipping" value={formatIDR(SHIPPING)} muted={muted} />
                  <Row label="Tax (10%)" value={formatIDR(cartTotal * 0.1)} muted={muted} />
                </div>

                <div className={`pt-5 border-t ${subtle} flex items-baseline justify-between`}>
                  <span className={`text-[10px] tracking-[0.3em] uppercase ${accentSoft}`}>Grand Total</span>
                  <span className={`font-display text-2xl font-light ${accent}`}>
                    {formatIDR(cartTotal + SHIPPING + QUARANTINE + cartTotal * 0.1)}
                  </span>
                </div>

                <Link
                  to="/checkout"
                  className={`group relative overflow-hidden h-14 border flex items-center justify-center gap-3 text-[11px] tracking-[0.3em] uppercase transition-all duration-500 ${cta}`}
                >
                  Secure This Specimen
                  <ArrowRight size={14} strokeWidth={1.2} className="transition-transform group-hover:translate-x-1" />
                </Link>

                <div className={`flex items-start gap-3 pt-4 border-t ${subtle}`}>
                  <ShieldCheck size={16} strokeWidth={1.2} className={`${accent} mt-0.5 shrink-0`} />
                  <p className={`text-[11px] leading-relaxed font-light ${muted}`}>
                    Concierge escort, six-week quarantine matrix, and DNA-verified provenance included with every reservation.
                  </p>
                </div>
              </motion.div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

function Row({ label, value, muted }: { label: string; value: string; muted: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className={`text-xs tracking-wide ${muted}`}>{label}</span>
      <span className="text-xs">{value}</span>
    </div>
  );
}

function EmptyVault() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const isEmerald = theme === "emerald";
  const accent = isLight ? "text-amber-700" : isEmerald ? "text-emerald-200" : "text-amber-200";
  const muted = isLight ? "text-zinc-600" : isEmerald ? "text-emerald-100/70" : "text-white/55";
  const ringColor = isLight ? "border-amber-700/30" : isEmerald ? "border-emerald-300/30" : "border-amber-300/20";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={spring}
      className="flex flex-col items-center justify-center text-center py-32 gap-8"
    >
      <div className="relative">
        <div className={`absolute inset-0 rounded-full blur-3xl ${isLight ? "bg-amber-300/20" : isEmerald ? "bg-emerald-400/20" : "bg-amber-300/10"}`} />
        <div className={`relative w-32 h-32 rounded-full border ${ringColor} flex items-center justify-center`}>
          <Sparkles size={28} strokeWidth={1} className={accent} />
        </div>
      </div>
      <div className="flex flex-col gap-3 max-w-md">
        <h2 className="font-display text-3xl font-light tracking-tight">
          Your private collection vault is currently empty.
        </h2>
        <p className={`text-sm leading-relaxed font-light ${muted}`}>
          Step into the gallery and reserve a living masterpiece, hand-selected from our private bloodlines.
        </p>
      </div>
      <Link
        to="/shop"
        className={`group h-12 px-8 border flex items-center gap-3 text-[10px] tracking-[0.35em] uppercase transition-all duration-500 ${
          isLight
            ? "border-amber-700/40 text-amber-800 hover:bg-amber-700/[0.08]"
            : isEmerald
            ? "border-emerald-300/40 text-emerald-100 hover:bg-emerald-300/[0.08]"
            : "border-amber-300/40 text-amber-100 hover:bg-amber-300/[0.06]"
        }`}
      >
        Explore Rare Specimens
        <ArrowRight size={13} strokeWidth={1.2} className="transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}
