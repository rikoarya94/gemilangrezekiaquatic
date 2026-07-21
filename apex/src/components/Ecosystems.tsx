import { motion } from "framer-motion";
import { Check } from "lucide-react";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

const features = [
  "Closed-loop automated chemistry & telemetry",
  "Spectral lighting tuned to specimen biorhythm",
  "Six-week pathogen quarantine matrices",
  "Redundant silent filtration architecture",
  "On-call concierge maintenance, globally",
];

export function Ecosystems() {
  return (
    <section id="ecosystems" className="relative py-32 md:py-40 bg-neutral-950">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={spring}
          className="relative aspect-[4/5] overflow-hidden border border-white/[0.05]"
        >
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1400"
            alt="Penthouse closed-loop aquarium installation"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-black/30" />
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div>
              <span className="text-[9px] tracking-[0.3em] uppercase text-amber-200/70">Atelier Edition</span>
              <div className="text-3xl font-display font-light text-white">01 / 12</div>
            </div>
            <span className="text-[9px] tracking-[0.3em] uppercase text-white/60">Jakarta · Bali</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ ...spring, delay: 0.1 }}
          className="flex flex-col gap-8"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-amber-300/40" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">
              The Bespoke Atelier
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-white leading-[1.1] tracking-tight">
            Closed-loop ecosystems, engineered as quietly as <em className="text-amber-200/90 not-italic">a private gallery</em>.
          </h2>
          <p className="text-sm leading-[1.9] text-white/55 max-w-lg font-light">
            Each ecosystem is conceived as architecture — silent, climate-stable, chemically autonomous.
            We compose macro nutrition, lighting spectra, and pathogen quarantine matrices into a single
            continuous environment for our specimens.
          </p>

          <ul className="flex flex-col gap-3 pt-4">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-4 text-sm text-white/70 font-light">
                <Check size={14} strokeWidth={1.2} className="text-amber-200/80 shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <a
            href="#concierge"
            className="self-start mt-4 border border-white/10 px-8 h-14 flex items-center text-[11px] tracking-[0.3em] uppercase text-white/80 hover:border-amber-300/40 hover:text-amber-200 transition-all duration-500"
          >
            Commission an Atelier
          </a>
        </motion.div>
      </div>
    </section>
  );
}
