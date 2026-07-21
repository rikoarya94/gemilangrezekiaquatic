import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Cpu } from "lucide-react";
import { useTheme } from "../store/theme";

const lines = [
  "Where Natures",
  "Become a Masterpiece",
];

const heroImg =
  "https://thumb.viva.co.id/media/frontend/thumbs3/2019/07/23/5d36d02c581ee-mengenal-berbagai-ikan-arwana-si-raja-ikan-hias_1265_711.jpg";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const { theme } = useTheme();
  const isLight = theme === "light";
  const isEmerald = theme === "emerald";

  const eyebrow = isLight ? "text-amber-800" : isEmerald ? "text-emerald-200/90" : "text-amber-200/80";
  const rule = isLight ? "bg-amber-700/40" : isEmerald ? "bg-emerald-300/40" : "bg-amber-300/40";
  const headline = isLight ? "text-stone-900" : isEmerald ? "text-emerald-50" : "text-white";
  const body = isLight ? "text-neutral-600" : isEmerald ? "text-emerald-100/70" : "text-white/55";
  const primaryBtn = isLight
    ? "border-amber-800/30 bg-amber-700/[0.06] text-amber-900 hover:bg-amber-700/[0.12]"
    : isEmerald
    ? "border-emerald-300/30 bg-emerald-300/[0.05] text-emerald-100"
    : "border-amber-300/30 bg-amber-300/[0.04] text-amber-100";
  const ghostBtn = isLight
    ? "border-stone-900/15 text-stone-800 hover:border-stone-900/35"
    : isEmerald
    ? "border-emerald-300/15 text-emerald-100/80 hover:border-emerald-300/35"
    : "border-white/10 text-white/80 hover:border-white/30";
  const frame = isLight
    ? "from-white/40 to-transparent border-stone-900/10 shadow-[0_30px_80px_-30px_rgba(120,80,30,0.25)]"
    : isEmerald
    ? "from-emerald-300/[0.05] to-transparent border-emerald-300/15"
    : "from-white/[0.05] to-transparent border-white/10";
  const imgOverlay = isLight
    ? "bg-gradient-to-t from-stone-900/40 via-transparent to-amber-100/10"
    : "bg-gradient-to-t from-black/80 via-black/10 to-black/30";
  const chip = isLight ? "bg-white/70 border-stone-900/10 text-stone-700" : "bg-black/40 border-white/10 text-white/70";
  const chipMono = isLight ? "bg-white/75 border-stone-900/10" : "bg-black/50 border-white/10";
  const chipLabel = isLight ? "text-stone-500" : "text-white/40";
  const chipValue = isLight ? "text-stone-900" : "text-white/90";
  const specimenNum = isLight ? "text-amber-800" : "text-amber-100/90";
  const radial = isLight
    ? "radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.18), transparent 55%), radial-gradient(ellipse at 10% 90%, rgba(255,245,225,0.4), transparent 55%)"
    : "radial-gradient(ellipse at 80% 20%, rgba(180,140,80,0.08), transparent 50%), radial-gradient(ellipse at 10% 90%, rgba(50,40,30,0.15), transparent 50%)";

  return (
    <section ref={ref} className="relative min-h-screen w-full overflow-hidden pt-32 pb-24">
      <div aria-hidden className="absolute inset-0 pointer-events-none" style={{ background: radial }} />
      <div className="relative max-w-[1500px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6 flex flex-col gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring}
            className="flex items-center gap-3"
          >
            <span className={`w-8 h-px ${rule}`} />
            <span className={`text-[10px] tracking-[0.35em] uppercase ${eyebrow}`}>
              Specimen Vault Edition 2026
            </span>
          </motion.div>

          <h1 className={`font-display font-light leading-[1.02] text-[clamp(2.6rem,6vw,5.5rem)] tracking-tight ${headline}`}>
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ ...spring, delay: 0.15 + i * 0.18 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...spring, delay: 0.8 }}
            className={`max-w-md text-sm leading-[1.9] font-light ${body}`}
          >
            Setiap spesimen dipilih bukan hanya karena keindahannya, tetapi juga karena silsilah, kualitas, dan keunikannya. Sebuah koleksi hidup yang menghadirkan kemewahan alami ke dalam ruang Anda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.95 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#vault"
              className={`group relative overflow-hidden border px-8 h-14 flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase transition-colors duration-500 ${primaryBtn}`}
            >
              <span className="relative z-10">Lihat Koleksi</span>
              <ArrowUpRight size={14} strokeWidth={1.2} className="relative z-10" />
              <span className="absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-amber-200/20 to-transparent skew-x-12 transition-transform duration-[1400ms] ease-out group-hover:translate-x-[400%]" />
            </a>
            <a
              href="#concierge"
              className={`border bg-transparent px-8 h-14 flex items-center text-[11px] tracking-[0.3em] uppercase transition-colors duration-500 ${ghostBtn}`}
            >
              Konsultasi Ahli
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-6 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...spring, delay: 0.3 }}
            className={`relative aspect-[4/5] w-full bg-gradient-to-br border shadow-2xl overflow-hidden ${frame}`}
          >
            <motion.img
              src={heroImg}
              alt="Imperial Super Red Arowana specimen"
              style={{ y }}
              className={`absolute inset-0 w-full h-[115%] object-cover ${isLight ? "opacity-95 contrast-[0.95] saturate-[0.92]" : "opacity-90"}`}
            />
            <div className={`absolute inset-0 ${imgOverlay}`} />

            <div className={`absolute top-6 left-6 flex items-center gap-2 px-3 h-8 backdrop-blur-xl border ${chip}`}>
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-[9px] tracking-[0.3em] uppercase">
                Vault 01 · Secure Stream
              </span>
            </div>

            <div className={`absolute bottom-6 right-6 flex items-center gap-3 px-4 py-3 backdrop-blur-xl border ${chipMono}`}>
              <Cpu size={14} strokeWidth={1.2} className={isLight ? "text-amber-800" : "text-amber-200"} />
              <div className="flex flex-col">
                <span className={`text-[8px] tracking-[0.3em] uppercase ${chipLabel}`}>Microchip</span>
                <span className={`text-[10px] tracking-[0.2em] font-mono ${chipValue}`}>AX-AR-0042</span>
              </div>
            </div>

            <div className="absolute bottom-6 left-6">
              <span className={`text-[9px] tracking-[0.3em] uppercase ${chipLabel}`}>Specimen No.</span>
              <div className={`text-2xl font-display font-light ${specimenNum}`}>01 / 12</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
