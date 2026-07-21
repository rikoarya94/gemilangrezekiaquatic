import { ShieldCheck, Truck, Award } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  {
    icon: ShieldCheck,
    title: "Genetic & DNA Verification",
    body: "Every specimen registered with microchip provenance and lineage validation across multiple authenticated generations.",
  },
  {
    icon: Truck,
    title: "Bespoke Climate Transport",
    body: "Pressure-stable, temperature-regulated, oxygen-monitored transit. Hand-escorted by accredited aquatic logistics specialists.",
  },
  {
    icon: Award,
    title: "Elite Quarantine Verification",
    body: "A six-week pathogen matrix in isolated atelier vaults precedes every release. No exceptions, no compromise.",
  },
];

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export function Trust() {
  return (
    <section className="relative border-y border-white/[0.05] bg-black">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 grid md:grid-cols-3">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ ...spring, delay: i * 0.12 }}
              className={`py-16 md:py-20 px-6 md:px-10 flex flex-col gap-6 ${
                i !== items.length - 1 ? "md:border-r border-white/[0.05]" : ""
              }`}
            >
              <div className="relative w-12 h-12 flex items-center justify-center border border-amber-300/20 rounded-full">
                <div className="absolute inset-0 rounded-full bg-amber-300/[0.04] blur-md" />
                <Icon size={18} strokeWidth={1.2} className="text-amber-200 relative" />
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-[9px] tracking-[0.35em] uppercase text-amber-200/70">
                  0{i + 1} · Pillar
                </span>
                <h3 className="font-display text-2xl font-light text-white leading-tight">
                  {it.title}
                </h3>
                <p className="text-sm leading-[1.9] text-white/50 max-w-sm font-light">{it.body}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
