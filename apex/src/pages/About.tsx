import { useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../store/theme";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

const HERO = "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=2000";
const SPLIT = "https://www.garnelio.de/media/image/64/52/2c/IMG-8399Z.jpg";

const milestones = [
  { year: "2017", title: "Private Collector Origins", body: "Founded as a private collector studio sourcing rare Indonesian Arowana bloodlines for a closed circle of enthusiasts." },
  { year: "2019", title: "First DNA Certified Imports", body: "Introduced microchip-verified provenance and pathogen quarantine as standard practice for every specimen." },
  { year: "2021", title: "Luxury Ecosystem Expansion", body: "Launched bespoke aquascape architecture for penthouses, galleries, and private estates across Southeast Asia." },
  { year: "2024", title: "Elite Collector Concierge", body: "Opened the Concierge wing — a discreet acquisition, care, and curation service for our most decorated collectors." },
  { year: "2026", title: "Gemilang Rezeki Digital Vault", body: "Unveiled the digital flagship: a cinematic collector institution for living aquatic masterpieces." },
];

const team = [
  { name: "M. Ardyansyah", role: "Founder & Collector Director", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=900" },
  { name: "K. Wijaya", role: "Ecosystem Specialist", photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=900" },
  { name: "Dr. R. Halim", role: "Rare Specimen Curator", photo: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&q=80&w=900" },
  { name: "S. Pranata", role: "Concierge Manager", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=900" },
];

export default function About() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const isEmerald = theme === "emerald";

  useEffect(() => {
    document.title = "About — Gemilang Rezeki Aquatic";
  }, []);

  const bg = isLight
    ? "bg-stone-50 text-stone-900"
    : isEmerald
      ? "bg-emerald-950 text-emerald-50"
      : "bg-neutral-950 text-white";
  const label = isLight ? "text-amber-800/80" : isEmerald ? "text-emerald-300/90" : "text-amber-200/80";
  const muted = isLight ? "text-stone-600" : isEmerald ? "text-emerald-100/60" : "text-white/55";
  const border = isLight ? "border-stone-900/[0.08]" : isEmerald ? "border-emerald-300/[0.1]" : "border-white/[0.08]";
  const surface = isLight ? "bg-white/70" : isEmerald ? "bg-emerald-900/30" : "bg-white/[0.02]";
  const lineCol = isLight ? "bg-stone-900/15" : isEmerald ? "bg-emerald-300/20" : "bg-white/10";

  return (
    <main className={`${bg} min-h-screen pt-20 transition-colors duration-700`}>
      {/* Hero */}
      <section className="relative h-[90vh] min-h-[600px] overflow-hidden flex items-end">
        <img src={HERO} alt="Heritage" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
        {/* floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute w-1 h-1 rounded-full bg-amber-200/40"
              style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%` }}
              animate={{ y: [-20, 20, -20], opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 8 + (i % 5), repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
            />
          ))}
        </div>
        <div className="relative max-w-[1500px] mx-auto px-6 md:px-12 pb-24 flex flex-col gap-6 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring}
            className="flex items-center gap-3"
          >
            <span className="w-8 h-px bg-amber-300/60" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">Our Heritage</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl font-light leading-[1.02] tracking-tight max-w-4xl"
          >
            The Heritage of <em className="text-amber-200/90 not-italic">Gemilang Rezeki Aquatic</em>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.2 }}
            className="max-w-2xl text-base md:text-lg leading-[1.8] font-light text-white/70"
          >
            A private aquatic institution built from obsession, rarity, and living masterpieces.
          </motion.p>
        </div>
      </section>

      {/* Brand story split */}
      <section className="py-32 md:py-40">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="flex flex-col gap-10">
            <div className="flex items-center gap-3">
              <span className={`w-8 h-px ${isLight ? "bg-amber-800/40" : isEmerald ? "bg-emerald-300/40" : "bg-amber-300/40"}`} />
              <span className={`text-[10px] tracking-[0.35em] uppercase ${label}`}>Mission · Vision</span>
            </div>
            <div className="flex flex-col gap-3">
              <span className={`text-[10px] tracking-[0.3em] uppercase ${muted}`}>Mission</span>
              <p className="font-display text-2xl md:text-3xl font-light leading-[1.3]">
                To curate living aquatic masterpieces for elite collectors and architectural spaces.
              </p>
            </div>
            <div className={`h-px w-24 ${lineCol}`} />
            <div className="flex flex-col gap-3">
              <span className={`text-[10px] tracking-[0.3em] uppercase ${muted}`}>Vision</span>
              <p className="font-display text-2xl md:text-3xl font-light leading-[1.3]">
                To become Southeast Asia's most prestigious luxury aquatic collector institution.
              </p>
            </div>
          </div>
          <div className={`relative aspect-[4/5] overflow-hidden border ${border}`}>
            <img src={SPLIT} alt="Atelier" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={`py-32 border-t ${border}`}>
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="flex flex-col gap-6 mb-20">
            <div className="flex items-center gap-3">
              <span className={`w-8 h-px ${isLight ? "bg-amber-800/40" : isEmerald ? "bg-emerald-300/40" : "bg-amber-300/40"}`} />
              <span className={`text-[10px] tracking-[0.35em] uppercase ${label}`}>Milestones</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-light leading-[1.05] tracking-tight">
              A decade of <em className={isLight ? "text-amber-800/90 not-italic" : isEmerald ? "text-emerald-200/90 not-italic" : "text-amber-200/90 not-italic"}>quiet obsession</em>.
            </h2>
          </div>
          <div className="relative">
            <div className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-px ${lineCol}`} />
            <div className="flex flex-col gap-16">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ ...spring, delay: i * 0.05 }}
                  className={`relative flex flex-col md:flex-row md:items-center gap-6 md:gap-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-2 h-2 rounded-full ${isLight ? "bg-amber-700" : isEmerald ? "bg-emerald-300" : "bg-amber-300"} shadow-[0_0_12px_currentColor]`} />
                  <div className="md:w-1/2 md:text-right pl-10 md:pl-0 md:pr-12">
                    <span className={`text-[10px] tracking-[0.35em] uppercase ${label}`}>{m.year}</span>
                    <h3 className="mt-2 font-display text-2xl font-light leading-tight">{m.title}</h3>
                  </div>
                  <div className={`md:w-1/2 pl-10 md:pl-12 text-sm leading-[1.8] font-light ${muted}`}>
                    {m.body}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={`py-32 border-t ${border}`}>
        <div className="max-w-[1500px] mx-auto px-6 md:px-12">
          <div className="flex flex-col gap-6 mb-16">
            <div className="flex items-center gap-3">
              <span className={`w-8 h-px ${isLight ? "bg-amber-800/40" : isEmerald ? "bg-emerald-300/40" : "bg-amber-300/40"}`} />
              <span className={`text-[10px] tracking-[0.35em] uppercase ${label}`}>The Atelier</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-light leading-[1.05] tracking-tight">
              Meet The Curators.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ ...spring, delay: i * 0.08 }}
                className={`group flex flex-col gap-5 p-5 border ${border} ${surface} backdrop-blur-xl transition-all duration-700 hover:-translate-y-1`}
              >
                <div className={`relative aspect-[4/5] overflow-hidden border ${border}`}>
                  <img
                    src={p.photo}
                    alt={p.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-lg font-light">{p.name}</h3>
                  <span className={`text-[10px] tracking-[0.3em] uppercase ${muted}`}>{p.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
