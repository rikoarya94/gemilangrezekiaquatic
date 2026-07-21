import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { formatIDR } from "../data/products";
import { useShop } from "../store/shop";

export default function Checkout() {
  useEffect(() => {
    document.title = "Secure Checkout — Gemilang Rezeki Aquatic";
  }, []);
  return <CheckoutPage />;
}

const SHIPPING = 2_500_000;
const QUARANTINE = 1_500_000;

const payments = [
  { id: "bank", label: "Bank Transfer", hint: "BCA / Mandiri Priority" },
  { id: "qris", label: "QRIS", hint: "Instant Indonesia" },
  { id: "card", label: "Credit Card", hint: "Visa · Mastercard · Amex" },
  { id: "usdt", label: "USDT / USDC", hint: "TRC20 · ERC20" },
  { id: "concierge", label: "Concierge Invoice", hint: "Direct private invoice" },
];

function CheckoutPage() {
  const { cartItems, subtotal, clearCart } = useShop();
  const [method, setMethod] = useState("bank");
  const [done, setDone] = useState(false);
  const total = subtotal + (cartItems.length ? SHIPPING + QUARANTINE : 0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(true);
    setTimeout(() => clearCart(), 600);
  };

  return (
    <main className="bg-black text-white min-h-screen pt-32 pb-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-24 text-center max-w-2xl mx-auto"
            >
              <div className="mx-auto w-16 h-16 rounded-full border border-amber-300/40 flex items-center justify-center mb-8">
                <CheckCircle2 size={22} strokeWidth={1.2} className="text-amber-200" />
              </div>
              <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">Vault Confirmation</span>
              <h1 className="mt-6 font-display text-4xl md:text-5xl font-light leading-[1.05] tracking-tight">
                Your specimen has been reserved within the<br />
                <em className="text-amber-200/90 not-italic">Gemilang Rezeki Aquatic Collector Vault.</em>
              </h1>
              <p className="mt-6 text-sm text-white/55 font-light leading-relaxed">
                Concierge kami akan menghubungi Anda dalam 24 jam untuk verifikasi pembayaran, jadwal quarantine,
                dan pengaturan secure climate transport.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 mt-10 h-12 px-8 border border-amber-300/40 bg-amber-300/[0.05] text-[10px] tracking-[0.3em] uppercase text-amber-100"
              >
                Return to Vault <ArrowRight size={12} strokeWidth={1.2} />
              </Link>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex flex-col gap-6 mb-12">
                <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">Secure Checkout</span>
                <h1 className="font-display text-5xl md:text-6xl font-light leading-[1.02] tracking-tight">
                  Reserve your specimens.
                </h1>
              </div>

              {cartItems.length === 0 ? (
                <div className="py-20 text-center border border-white/[0.05]">
                  <p className="text-sm text-white/50 font-light">Vault Anda kosong.</p>
                  <Link to="/shop" className="inline-block mt-4 text-[10px] tracking-[0.3em] uppercase text-amber-200">
                    Jelajahi Vault →
                  </Link>
                </div>
              ) : (
                <form onSubmit={submit} className="grid lg:grid-cols-12 gap-16">
                  <div className="lg:col-span-7 flex flex-col gap-14">
                    <Section title="Collector Information">
                      <div className="grid sm:grid-cols-2 gap-7">
                        <Field label="Full Name" required />
                        <Field label="Email" type="email" required />
                        <Field label="Phone (WhatsApp)" required />
                        <Field label="City" required />
                      </div>
                      <Field label="Delivery Address" required textarea />
                    </Section>

                    <Section title="Payment Method">
                      <div className="flex flex-col gap-2">
                        {payments.map((p) => (
                          <label
                            key={p.id}
                            className={`cursor-pointer px-5 py-4 flex items-center justify-between border-b transition-all duration-500 ${
                              method === p.id
                                ? "border-amber-300/40 bg-amber-300/[0.025] shadow-[0_0_30px_-12px_rgba(245,200,120,0.4)]"
                                : "border-white/[0.05] hover:border-white/15"
                            }`}
                          >
                            <input
                              type="radio"
                              name="pay"
                              className="sr-only"
                              checked={method === p.id}
                              onChange={() => setMethod(p.id)}
                            />
                            <div className="flex flex-col gap-1">
                              <span className="text-sm font-light tracking-wide text-white">{p.label}</span>
                              <span className="text-[10px] tracking-[0.3em] uppercase text-white/35">{p.hint}</span>
                            </div>
                            <span className={`w-4 h-4 rounded-full border transition-all duration-500 flex items-center justify-center ${
                              method === p.id ? "border-amber-300/60" : "border-white/15"
                            }`}>
                              {method === p.id && <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />}
                            </span>
                          </label>
                        ))}
                      </div>
                    </Section>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="lg:sticky lg:top-28 border border-amber-300/[0.08] p-10 flex flex-col gap-8 bg-zinc-950/30 shadow-[0_0_60px_-20px_rgba(245,200,120,0.18)]">
                      <span className="text-[10px] tracking-[0.4em] uppercase text-amber-200/80">Reserve Summary</span>
                      <ul className="flex flex-col gap-5">
                        {cartItems.map(({ product, qty }) => (
                          <li key={product.id} className="flex gap-4 pb-5 border-b border-white/[0.04] last:border-0">
                            <img src={product.imageUrl} alt="" className="w-14 h-16 object-cover border border-white/[0.06]" />
                            <div className="flex-1 min-w-0">
                              <div className="text-sm text-white/90 font-light truncate">{product.name}</div>
                              <div className="text-[10px] tracking-[0.3em] uppercase text-white/35 mt-1.5">Qty {qty}</div>
                            </div>
                            <div className="text-sm text-amber-100/80 font-light">{formatIDR(product.price * qty)}</div>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-col gap-3 text-xs text-white/55 font-light">
                        <Row k="Subtotal" v={formatIDR(subtotal)} />
                        <Row k="Secure Climate Shipping" v={formatIDR(SHIPPING)} />
                        <Row k="Elite Quarantine Handling" v={formatIDR(QUARANTINE)} />
                      </div>
                      <div className="flex items-end justify-between pt-6 border-t border-white/[0.04]">
                        <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80 pb-1">Reserve Total</span>
                        <span className="font-display text-3xl font-light text-amber-100 leading-none">{formatIDR(total)}</span>
                      </div>
                      <button
                        type="submit"
                        className="h-14 border border-amber-300/40 bg-amber-300/[0.05] text-[11px] tracking-[0.35em] uppercase text-amber-100 hover:bg-amber-300/[0.12] hover:shadow-[0_0_40px_-10px_rgba(245,200,120,0.5)] transition-all duration-500 flex items-center justify-center gap-3"
                      >
                        Secure This Specimen <ArrowRight size={14} strokeWidth={1.2} />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">{title}</h2>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}

function Field({ label, type = "text", required, textarea }: { label: string; type?: string; required?: boolean; textarea?: boolean }) {
  const cls = "w-full bg-transparent border-0 border-b border-white/[0.08] focus:border-amber-300/50 focus:shadow-[0_4px_24px_-12px_rgba(245,200,120,0.5)] outline-none px-1 py-3 text-base text-white placeholder-white/25 font-light transition-all duration-500";
  return (
    <label className="flex flex-col gap-3">
      <span className="text-[10px] tracking-[0.35em] uppercase text-white/45 font-light">{label}</span>
      {textarea ? <textarea required={required} rows={3} className={cls} /> : <input type={type} required={required} className={cls} />}
    </label>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between">
      <span>{k}</span>
      <span>{v}</span>
    </div>
  );
}
