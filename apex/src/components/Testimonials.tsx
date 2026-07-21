import { motion } from "framer-motion";
import { Star } from "lucide-react";

const items = [
  {
    quote:
      "The Vault delivery felt closer to receiving a Patek than acquiring a living animal. Documentation, lineage, ceremony — all immaculate.",
    name: "H. Tanoto",
    role: "Private Collector · Singapore",
  },
  {
    quote:
      "Our Atelier ecosystem has run silently for two years. The concierge tier is what separates Apex from every other operator in the region.",
    name: "Estate of M. Wijaya",
    role: "Bali Residence",
  },
  {
    quote:
      "I trust their quarantine matrix more than I trust my own vet. Three Mythical-grade specimens, zero incidents, full DNA trace.",
    name: "C. Halim",
    role: "Founder · Aurum Group",
  },
];

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export function Testimonials() {
  return (
    <section className="relative py-32 md:py-40 bg-black border-t border-white/[0.05]">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-6 mb-16 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-amber-300/40" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">
              Collector Review Vault
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-white leading-[1.1] tracking-tight">
            Trusted by the world's most discreet <em className="text-amber-200/90 not-italic">estates</em>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {items.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ ...spring, delay: i * 0.1 }}
              className={`flex flex-col gap-8 p-8 md:p-10 border border-white/[0.05] bg-zinc-950/40 ${
                i === 1 ? "md:translate-y-8" : ""
              }`}
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star
                    key={k}
                    size={12}
                    strokeWidth={1}
                    className="text-amber-300/70"
                    fill="currentColor"
                  />
                ))}
              </div>
              <blockquote className="font-display text-xl md:text-2xl text-white/85 font-light leading-snug">
                "{t.quote}"
              </blockquote>
              <figcaption className="pt-6 border-t border-white/[0.05]">
                <div className="text-sm text-white/90 font-light">{t.name}</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-white/40 mt-1">
                  {t.role}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
