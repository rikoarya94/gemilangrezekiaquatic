import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { useTheme } from "../store/theme";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export default function SuccessPage() {
  useEffect(() => {
    document.title = "Reservation Confirmed — Gemilang Rezeki Aquatic";
  }, []);

  const { theme } = useTheme();
  const isLight = theme === "light";
  const isEmerald = theme === "emerald";

  const bg = isLight
    ? "bg-[#f7f3ec] text-zinc-900"
    : isEmerald
    ? "bg-emerald-950 text-emerald-50"
    : "bg-black text-white";
  const muted = isLight ? "text-zinc-600" : isEmerald ? "text-emerald-100/70" : "text-white/55";
  const accent = isLight ? "text-amber-700" : isEmerald ? "text-emerald-200" : "text-amber-200";
  const accentSoft = isLight ? "text-amber-700/80" : isEmerald ? "text-emerald-300/80" : "text-amber-200/80";
  const glow = isLight ? "bg-amber-400/25" : isEmerald ? "bg-emerald-400/25" : "bg-amber-300/15";
  const ring = isLight ? "border-amber-700/30" : isEmerald ? "border-emerald-300/30" : "border-amber-300/25";
  const btnPrimary = isLight
    ? "border-amber-700/40 bg-amber-700/[0.06] text-amber-800 hover:bg-amber-700/[0.12]"
    : isEmerald
    ? "border-emerald-300/40 bg-emerald-300/[0.06] text-emerald-100 hover:bg-emerald-300/[0.12]"
    : "border-amber-300/40 bg-amber-300/[0.04] text-amber-100 hover:bg-amber-300/[0.08]";
  const btnGhost = isLight
    ? "border-black/15 text-zinc-800 hover:border-amber-700/40"
    : isEmerald
    ? "border-emerald-300/15 text-emerald-100 hover:border-emerald-300/40"
    : "border-white/10 text-white/80 hover:border-amber-300/40";

  return (
    <main className={`min-h-screen pt-32 pb-32 flex items-center justify-center relative overflow-hidden ${bg}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
        className={`absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[140px] pointer-events-none ${glow}`}
      />

      <div className="relative max-w-2xl mx-auto px-6 flex flex-col items-center text-center gap-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={spring}
          className="relative"
        >
          <div className={`w-28 h-28 rounded-full border ${ring} flex items-center justify-center`}>
            <CheckCircle2 size={36} strokeWidth={1} className={accent} />
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className={`absolute -inset-3 rounded-full border ${ring} opacity-30`}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.2 }}
          className="flex flex-col gap-5"
        >
          <div className="flex items-center justify-center gap-3">
            <span className={`w-8 h-px ${isLight ? "bg-amber-700/50" : isEmerald ? "bg-emerald-300/50" : "bg-amber-300/40"}`} />
            <span className={`text-[10px] tracking-[0.35em] uppercase ${accentSoft}`}>
              Reservation Confirmed
            </span>
            <span className={`w-8 h-px ${isLight ? "bg-amber-700/50" : isEmerald ? "bg-emerald-300/50" : "bg-amber-300/40"}`} />
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-light tracking-tight leading-tight">
            Your specimen has been successfully reserved in Vault Security.
          </h1>
          <p className={`text-sm leading-relaxed font-light ${muted}`}>
            A private concierge will contact you within 24 hours to coordinate quarantine clearance,
            climate transport, and ceremonial handover.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
        >
          <Link
            to="/shop"
            className={`group h-12 px-8 border flex items-center justify-center gap-3 text-[10px] tracking-[0.35em] uppercase transition-all duration-500 ${btnPrimary}`}
          >
            Back to Vault
            <ArrowRight size={13} strokeWidth={1.2} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/heritage"
            className={`h-12 px-8 border flex items-center justify-center gap-3 text-[10px] tracking-[0.35em] uppercase transition-all duration-500 ${btnGhost}`}
          >
            <Sparkles size={12} strokeWidth={1.2} /> View Collection
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
