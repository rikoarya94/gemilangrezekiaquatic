import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Lock } from "lucide-react";
import { useCart } from "react-use-cart";
import { useTheme } from "../store/theme";
import { formatIDR } from "../data/products";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

const couriers = [
  { id: "jne", label: "JNE Priority", hint: "Nationwide · 1-2 days", cost: 250_000 },
  { id: "gosend", label: "GoSend Exclusive", hint: "Same-day metropolitan", cost: 350_000 },
  { id: "vip", label: "VIP Climate Cargo", hint: "Temperature-controlled crate", cost: 2_500_000 },
  { id: "concierge", label: "Private Concierge Delivery", hint: "Hand-escort by curator", cost: 8_500_000 },
];

const payments = [
  { id: "bank", label: "Bank Transfer", hint: "BCA · Mandiri Priority" },
  { id: "qris", label: "QRIS", hint: "Instant Indonesia" },
  { id: "card", label: "Credit Card", hint: "Visa · Mastercard · Amex" },
  { id: "usdt", label: "USDT / USDC", hint: "TRC20 · ERC20" },
  { id: "concierge", label: "Concierge Invoice", hint: "Direct private invoice" },
];

const QUARANTINE = 1_500_000;

export default function CheckoutPage() {
  useEffect(() => {
    document.title = "Secure Reservation — Gemilang Rezeki Aquatic";
  }, []);

  const navigate = useNavigate();
  const { items, isEmpty, cartTotal, emptyCart } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const { theme } = useTheme();
  const isLight = theme === "light";
  const isEmerald = theme === "emerald";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    province: "",
    city: "",
    postalCode: "",
    courier: "",
    paymentMethod: "",
  });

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
  const fieldBg = isLight
    ? "bg-white/70 border-black/[0.1] focus:border-amber-700/50 placeholder:text-zinc-400"
    : isEmerald
    ? "bg-emerald-900/30 border-emerald-300/[0.12] focus:border-emerald-300/50 placeholder:text-emerald-200/30"
    : "bg-white/[0.02] border-white/[0.08] focus:border-amber-300/40 placeholder:text-white/25";
  const cta = isLight
    ? "border-amber-700/40 bg-amber-700/[0.06] text-amber-800 hover:bg-amber-700/[0.12]"
    : isEmerald
    ? "border-emerald-300/40 bg-emerald-300/[0.06] text-emerald-100 hover:bg-emerald-300/[0.12]"
    : "border-amber-300/40 bg-amber-300/[0.04] text-amber-100 hover:bg-amber-300/[0.08]";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("[Checkout] Submitting order", { items, formData });

    if (!items || items.length === 0) {
      alert("Your vault is empty. Please add a specimen before reserving.");
      return;
    }
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.address.trim()) {
      alert("Please complete your collector information (name, email, phone, address).");
      return;
    }
    if (!formData.courier) {
      alert("Please select a delivery method.");
      return;
    }
    if (!formData.paymentMethod) {
      alert("Please select a payment method.");
      return;
    }

    setSubmitting(true);

    const selectedCourier = couriers.find((c) => c.id === formData.courier);
    const shippingCost = selectedCourier ? selectedCourier.cost : 0;
    const tax = cartTotal * 0.1;
    const finalTotal = cartTotal + tax + shippingCost + QUARANTINE;

    const order = {
      id: `GRA-${Date.now()}`,
      createdAt: new Date().toISOString(),
      customer: formData,
      items,
      subtotal: cartTotal,
      quarantine: QUARANTINE,
      shipping: shippingCost,
      tax,
      total: finalTotal,
    };

    try {
      const existing = JSON.parse(localStorage.getItem("orders") || "[]");
      existing.push(order);
      localStorage.setItem("orders", JSON.stringify(existing));
      localStorage.setItem("lastOrder", JSON.stringify(order));
      console.log("[Checkout] Order saved", order);
    } catch (err) {
      console.error("[Checkout] Failed to save order", err);
    }

    emptyCart();
    navigate("/success", { replace: true });
  };

  if (isEmpty) {
    return (
      <main className={`min-h-screen pt-32 pb-32 flex items-center justify-center ${bg}`}>
        <div className="flex flex-col items-center gap-6 text-center px-6">
          <span className={`text-[10px] tracking-[0.35em] uppercase ${accentSoft}`}>No Reservation Pending</span>
          <h1 className="font-display text-4xl font-light">Your vault holds no specimens.</h1>
          <Link
            to="/shop"
            className={`mt-2 h-12 px-8 border flex items-center gap-3 text-[10px] tracking-[0.35em] uppercase ${cta}`}
          >
            Enter the Gallery <ArrowRight size={13} strokeWidth={1.2} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={`min-h-screen pt-32 pb-32 transition-colors duration-700 ${bg}`}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
          className="flex flex-col gap-4 mb-16"
        >
          <div className="flex items-center gap-3">
            <span className={`w-10 h-px ${isLight ? "bg-amber-700/50" : isEmerald ? "bg-emerald-300/50" : "bg-amber-300/40"}`} />
            <span className={`text-[10px] tracking-[0.35em] uppercase ${accentSoft}`}>
              Concierge Acquisition · Secure Reservation
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-light leading-[1.05] tracking-tight">
            Confirm Your Reservation
          </h1>
          <p className={`text-sm leading-relaxed font-light max-w-2xl ${muted}`}>
            Provide your collector credentials. Our private concierge will coordinate the secure
            handover of your specimen with white-glove precision.
          </p>
        </motion.div>

        <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-12 gap-12">
          {/* LEFT — Collector form */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-10">
            <Section title="Collector Information" accentSoft={accentSoft} subtle={subtle}>
              <div className="grid md:grid-cols-2 gap-4">
                <Field name="fullName" label="Full Name" value={formData.fullName} onChange={handleChange} fieldBg={fieldBg} accentSoft={accentSoft} />
                <Field name="email" type="email" label="Email" value={formData.email} onChange={handleChange} fieldBg={fieldBg} accentSoft={accentSoft} />
                <Field name="phone" label="Phone Number" value={formData.phone} onChange={handleChange} fieldBg={fieldBg} accentSoft={accentSoft} />
                <Field name="postalCode" label="Postal Code" value={formData.postalCode} onChange={handleChange} fieldBg={fieldBg} accentSoft={accentSoft} />
                <div className="md:col-span-2">
                  <Field name="address" label="Delivery Address" value={formData.address} onChange={handleChange} fieldBg={fieldBg} accentSoft={accentSoft} />
                </div>
                <Field name="province" label="Province" value={formData.province} onChange={handleChange} fieldBg={fieldBg} accentSoft={accentSoft} />
                <Field name="city" label="City" value={formData.city} onChange={handleChange} fieldBg={fieldBg} accentSoft={accentSoft} />
              </div>
            </Section>

            <Section title="Delivery Method" accentSoft={accentSoft} subtle={subtle}>
              <div className="grid sm:grid-cols-2 gap-3">
                {couriers.map((c) => {
                  const active = formData.courier === c.id;
                  return (
                    <label
                      key={c.id}
                      className={`cursor-pointer p-5 border transition-all duration-500 flex flex-col gap-1.5 ${
                        active
                          ? isLight
                            ? "border-amber-700/50 bg-amber-700/[0.05]"
                            : isEmerald
                            ? "border-emerald-300/50 bg-emerald-300/[0.06]"
                            : "border-amber-300/50 bg-amber-300/[0.05]"
                          : `${border} hover:${isLight ? "border-amber-700/30" : isEmerald ? "border-emerald-300/30" : "border-amber-300/25"}`
                      }`}
                    >
                      <input
                        type="radio"
                        name="courier"
                        value={c.id}
                        checked={active}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <span className={`text-[10px] tracking-[0.3em] uppercase ${accentSoft}`}>{c.label}</span>
                      <span className={`text-[11px] ${muted}`}>{c.hint}</span>
                      <span className={`mt-1 text-sm ${accent}`}>{formatIDR(c.cost)}</span>
                    </label>
                  );
                })}
              </div>
            </Section>

            <Section title="Payment Method" accentSoft={accentSoft} subtle={subtle}>
              <div className="grid sm:grid-cols-2 gap-3">
                {payments.map((p) => {
                  const active = formData.paymentMethod === p.id;
                  return (
                    <label
                      key={p.id}
                      className={`cursor-pointer p-5 border transition-all duration-500 flex flex-col gap-1 ${
                        active
                          ? isLight
                            ? "border-amber-700/50 bg-amber-700/[0.05]"
                            : isEmerald
                            ? "border-emerald-300/50 bg-emerald-300/[0.06]"
                            : "border-amber-300/50 bg-amber-300/[0.05]"
                          : `${border} hover:${isLight ? "border-amber-700/30" : isEmerald ? "border-emerald-300/30" : "border-amber-300/25"}`
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={p.id}
                        checked={active}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <span className={`text-[10px] tracking-[0.3em] uppercase ${accentSoft}`}>{p.label}</span>
                      <span className={`text-[11px] ${muted}`}>{p.hint}</span>
                    </label>
                  );
                })}
              </div>
            </Section>
          </div>

          {/* RIGHT — Reservation summary */}
          <aside className="lg:col-span-5 xl:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.1 }}
              className={`sticky top-28 p-8 border ${panel} backdrop-blur-2xl flex flex-col gap-6`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-6 h-px ${isLight ? "bg-amber-700/50" : isEmerald ? "bg-emerald-300/50" : "bg-amber-300/40"}`} />
                <span className={`text-[10px] tracking-[0.35em] uppercase ${accentSoft}`}>
                  Specimen Reservation
                </span>
              </div>

              <ul className="flex flex-col gap-5 max-h-[320px] overflow-y-auto pr-2">
                {items.map((it: any) => (
                  <li key={it.id} className={`flex gap-4 pb-5 border-b ${subtle} last:border-0`}>
                    <div className={`relative w-16 h-20 flex-shrink-0 overflow-hidden border ${border}`}>
                      <img src={it.imageUrl || it.image} alt={it.name} className="absolute inset-0 w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <span className={`text-[9px] tracking-[0.3em] uppercase ${accentSoft}`}>
                        {it.rarity || "Certified"}
                      </span>
                      <span className="text-sm font-display leading-tight truncate">{it.name}</span>
                      <div className={`flex justify-between text-[11px] ${muted}`}>
                        <span>Qty {it.quantity}</span>
                        <span className={accent}>{formatIDR(it.price * it.quantity)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3 text-sm font-light">
                <Row label="Subtotal" value={formatIDR(cartTotal)} muted={muted} />
                <Row label="Quarantine Handling" value={formatIDR(QUARANTINE)} muted={muted} />
                <Row label="Shipping" value={formData.courier ? formatIDR(couriers.find(c => c.id === formData.courier)!.cost) : "—"} muted={muted} />
                <Row label="Tax (10%)" value={formatIDR(cartTotal * 0.1)} muted={muted} />
              </div>

              <div className={`pt-5 border-t ${subtle} flex items-baseline justify-between`}>
                <span className={`text-[10px] tracking-[0.3em] uppercase ${accentSoft}`}>Grand Total</span>
                <span className={`font-display text-2xl font-light ${accent}`}>
                  {formatIDR(cartTotal + QUARANTINE + cartTotal * 0.1 + (formData.courier ? couriers.find(c => c.id === formData.courier)!.cost : 0))}
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={`group relative overflow-hidden h-14 border flex items-center justify-center gap-3 text-[11px] tracking-[0.3em] uppercase transition-all duration-500 ${cta} ${submitting ? "opacity-60 cursor-wait" : ""}`}
              >
                <Lock size={13} strokeWidth={1.2} />
                {submitting ? "Securing Reservation…" : "Place Secure Reservation"}
                <ArrowRight size={14} strokeWidth={1.2} className="transition-transform group-hover:translate-x-1" />
              </button>

              <div className={`flex items-start gap-3 pt-4 border-t ${subtle}`}>
                <ShieldCheck size={16} strokeWidth={1.2} className={`${accent} mt-0.5 shrink-0`} />
                <p className={`text-[11px] leading-relaxed font-light ${muted}`}>
                  All transactions are processed under encrypted concierge protocol. Specimen
                  release is contingent on quarantine clearance.
                </p>
              </div>
            </motion.div>
          </aside>
        </form>
      </div>
    </main>
  );
}

function Section({ title, children, accentSoft, subtle }: any) {
  return (
    <section className="flex flex-col gap-5">
      <div className={`flex items-center gap-3 pb-3 border-b ${subtle}`}>
        <span className={`text-[10px] tracking-[0.35em] uppercase ${accentSoft}`}>{title}</span>
      </div>
      {children}
    </section>
  );
}

function Field({ name, label, value, onChange, type = "text", fieldBg, accentSoft }: any) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className={`text-[9px] tracking-[0.3em] uppercase ${accentSoft}`}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className={`h-12 px-4 border outline-none text-sm font-light transition-colors ${fieldBg}`}
      />
    </div>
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
