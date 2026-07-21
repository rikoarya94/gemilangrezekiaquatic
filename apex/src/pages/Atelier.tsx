import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Sparkles, Compass, Gem, Cpu, Wrench, Home } from "lucide-react";
import { useTheme } from "../store/theme";

export default function Atelier() {
  useEffect(() => {
    document.title = "The Atelier — Gemilang Rezeki Aquatic";
  }, []);
  return <AtelierPage />;
}

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

const services = [
  { icon: Home, title: "Private Aquarium Architecture", text: "Custom-built luxury aquariums integrated into villas, penthouses, lounges, and executive interiors.", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1400" },
  { icon: Sparkles, title: "Elite Aquascape Design", text: "Museum-grade aquascape compositions using imported stone, wood, and rare aquatic flora.", img: "https://images.unsplash.com/photo-1520637836862-4d197d17c55a?auto=format&fit=crop&q=80&w=1400" },
  { icon: Gem, title: "Rare Specimen Curation", text: "Private sourcing for certified bloodline Arowanas, exotic predators, and collector-grade discus.", img: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=1400" },
  { icon: Cpu, title: "Smart Ecosystem Engineering", text: "Automated filtration, lighting, temperature, and oxygen systems engineered for elite aquatic stability.", img: "https://images.unsplash.com/photo-1571752726703-5e7d1f6a986d?auto=format&fit=crop&q=80&w=1400" },
  { icon: Wrench, title: "Concierge Maintenance Program", text: "Scheduled premium maintenance with ecosystem monitoring and water health optimization.", img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&q=80&w=1400" },
  { icon: Compass, title: "Collector Room Consultation", text: "Luxury interior integration for showcasing living aquatic masterpieces.", img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1400" },
];

const process = [
  { n: "01", title: "Private Consultation", text: "Understand collector preferences, interior style, and specimen goals." },
  { n: "02", title: "Ecosystem Blueprint", text: "Develop cinematic 3D-inspired aquarium concepts and layouts." },
  { n: "03", title: "Specimen Curation", text: "Select rare fish, bloodlines, aquascapes, and ecosystem pairings." },
  { n: "04", title: "Installation & Calibration", text: "Deploy luxury ecosystem systems with precise environmental balancing." },
  { n: "05", title: "Concierge Aftercare", text: "Ongoing ecosystem monitoring and private maintenance service." },
];

const projects = [
  { title: "Jakarta Penthouse Ecosystem", cat: "Residential · Architectural", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1600", span: "lg:col-span-7 lg:row-span-2 aspect-[4/5]" },
  { title: "Bali Oceanic Villa Installation", cat: "Villa · Reef Composition", img: "https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&q=80&w=1200", span: "lg:col-span-5 aspect-[4/3]" },
  { title: "Executive Lounge Predator Wall", cat: "Commercial · Exotic Predators", img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&q=80&w=1200", span: "lg:col-span-5 aspect-[4/3]" },
  { title: "Imperial Arowana Gallery", cat: "Private Vault · Super Red", img: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=1200", span: "lg:col-span-6 aspect-[3/2]" },
  { title: "Private Collector Discus Sanctuary", cat: "Sanctuary · Show-Grade Discus", img: "https://images.unsplash.com/photo-1520637836862-4d197d17c55a?auto=format&fit=crop&q=80&w=1200", span: "lg:col-span-6 aspect-[3/2]" },
];

function AtelierPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const isEmerald = theme === "emerald";

  const text = isLight ? "text-stone-900" : isEmerald ? "text-emerald-50" : "text-white";
  const muted = isLight ? "text-neutral-600" : isEmerald ? "text-emerald-100/65" : "text-white/55";
  const subtle = isLight ? "text-neutral-500" : isEmerald ? "text-emerald-100/45" : "text-white/40";
  const accent = isLight ? "text-amber-800" : isEmerald ? "text-emerald-200" : "text-amber-200/80";
  const rule = isLight ? "bg-amber-700/40" : isEmerald ? "bg-emerald-300/40" : "bg-amber-300/40";
  const card = isLight ? "bg-white/55 border-stone-900/[0.06]" : isEmerald ? "bg-emerald-950/40 border-emerald-300/[0.08]" : "bg-white/[0.02] border-white/[0.06]";
  const cardHover = isLight ? "hover:border-amber-700/40" : isEmerald ? "hover:border-emerald-300/35" : "hover:border-amber-300/30";
  const inputBase = isLight
    ? "bg-transparent border-b border-stone-900/15 text-stone-900 placeholder-stone-400 focus:border-amber-700"
    : isEmerald
    ? "bg-transparent border-b border-emerald-300/15 text-emerald-50 placeholder-emerald-200/30 focus:border-emerald-300"
    : "bg-transparent border-b border-white/10 text-white placeholder-white/30 focus:border-amber-300/60";
  const primaryBtn = isLight
    ? "border-amber-800/30 bg-amber-700/[0.06] text-amber-900 hover:bg-amber-700/[0.12]"
    : isEmerald
    ? "border-emerald-300/30 bg-emerald-300/[0.05] text-emerald-100"
    : "border-amber-300/30 bg-amber-300/[0.04] text-amber-100";
  const ghostBtn = isLight
    ? "border-stone-900/15 text-stone-800 hover:border-stone-900/35"
    : isEmerald
    ? "border-emerald-300/15 text-emerald-100/80"
    : "border-white/10 text-white/80 hover:border-white/30";

  return (
    <main className={`min-h-screen pt-28 pb-24 ${text}`}>
      {/* HERO */}
      <section className="relative">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-6 flex flex-col gap-10">
            <div className="flex items-center gap-3">
              <span className={`w-8 h-px ${rule}`} />
              <span className={`text-[10px] tracking-[0.35em] uppercase ${accent}`}>The Atelier · Private Studio</span>
            </div>
            <h1 className={`font-display font-light leading-[1.02] text-[clamp(2.6rem,6vw,5.4rem)] tracking-tight`}>
              Designed For <em className={`not-italic ${accent}`}>Living</em><br/>Masterpieces.
            </h1>
            <p className={`max-w-md text-sm leading-[1.9] font-light ${muted}`}>
              Private bespoke aquatic ecosystems crafted for luxury residences, executive
              offices, and elite collector environments — quietly engineered, intimately
              composed.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#consultation" className={`border px-8 h-14 flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase ${primaryBtn}`}>
                Request Private Consultation <ArrowUpRight size={14} strokeWidth={1.2} />
              </a>
              <a href="#services" className={`border px-8 h-14 flex items-center text-[11px] tracking-[0.3em] uppercase ${ghostBtn}`}>
                Explore Bespoke Ecosystems
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...spring, delay: 0.2 }}
              className={`relative aspect-[4/5] overflow-hidden border ${card}`}
            >
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600" alt="Bespoke aquarium interior" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
              {Array.from({ length: 14 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-amber-200/40"
                  style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%` }}
                  animate={{ y: [0, -20, 0], opacity: [0.2, 0.7, 0.2] }}
                  transition={{ duration: 5 + (i % 4), repeat: Infinity, delay: i * 0.3 }}
                />
              ))}
              <div className="absolute bottom-6 left-6 right-6 backdrop-blur-xl bg-black/40 border border-white/10 p-5 flex items-center gap-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <div className="flex-1">
                  <div className="text-[9px] tracking-[0.3em] uppercase text-white/50">Atelier · By Invitation</div>
                  <div className="text-sm font-display text-white">Private Atelier Session Available</div>
                </div>
                <ArrowUpRight size={14} className="text-amber-200" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative mt-40">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12">
          <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
            <div className="flex flex-col gap-5 max-w-xl">
              <div className="flex items-center gap-3">
                <span className={`w-8 h-px ${rule}`} />
                <span className={`text-[10px] tracking-[0.35em] uppercase ${accent}`}>Bespoke Services</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight">Six disciplines, <em className={`not-italic ${accent}`}>one institution.</em></h2>
            </div>
            <p className={`text-sm font-light leading-[1.9] max-w-sm ${muted}`}>
              Every commission begins as architecture and ends as a living composition. We orchestrate the entire continuum.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}
                  transition={{ ...spring, delay: i * 0.06 }}
                  className={`group relative overflow-hidden border backdrop-blur-xl transition-colors duration-700 ${card} ${cardHover}`}
                >
                  <div className="relative aspect-[5/3] overflow-hidden">
                    <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110" style={{ filter: "grayscale(35%) brightness(0.78)" }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <div className="absolute top-4 left-4 w-9 h-9 grid place-items-center backdrop-blur-md bg-black/40 border border-white/10">
                      <Icon size={14} strokeWidth={1.2} className="text-amber-200" />
                    </div>
                  </div>
                  <div className="p-7 flex flex-col gap-3">
                    <div className={`text-[9px] tracking-[0.3em] uppercase ${accent}`}>0{i + 1} · Atelier Discipline</div>
                    <h3 className={`font-display text-2xl font-light leading-snug ${text}`}>{s.title}</h3>
                    <p className={`text-sm leading-[1.8] font-light ${muted}`}>{s.text}</p>
                  </div>
                  <span className={`pointer-events-none absolute inset-0 border opacity-0 group-hover:opacity-100 transition-opacity duration-700 ${isEmerald ? "border-emerald-300/30" : "border-amber-300/30"}`} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS TIMELINE */}
      <section className="relative mt-40">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <div className="flex flex-col gap-5 mb-20">
            <div className="flex items-center gap-3">
              <span className={`w-8 h-px ${rule}`} />
              <span className={`text-[10px] tracking-[0.35em] uppercase ${accent}`}>The Design Process</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight">Five movements toward a <em className={`not-italic ${accent}`}>living composition.</em></h2>
          </div>

          <div className="relative pl-10 md:pl-16">
            <span className={`absolute left-2 md:left-4 top-2 bottom-2 w-px ${isEmerald ? "bg-emerald-300/15" : isLight ? "bg-stone-900/10" : "bg-white/10"}`} />
            <div className="flex flex-col gap-16">
              {process.map((p, i) => (
                <motion.div
                  key={p.n}
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }}
                  transition={{ ...spring, delay: i * 0.08 }}
                  className="relative"
                >
                  <span className={`absolute -left-[34px] md:-left-[58px] top-2 w-3 h-3 rounded-full ${isEmerald ? "bg-emerald-300" : "bg-amber-300"} shadow-[0_0_24px_rgba(217,180,99,0.5)]`} />
                  <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-10">
                    <div className={`font-display text-3xl font-light ${accent} md:w-24`}>{p.n}</div>
                    <div className="flex-1">
                      <h3 className={`font-display text-2xl font-light mb-2 ${text}`}>{p.title}</h3>
                      <p className={`text-sm leading-[1.9] font-light max-w-xl ${muted}`}>{p.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="relative mt-40">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12">
          <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
            <div className="flex flex-col gap-5 max-w-xl">
              <div className="flex items-center gap-3">
                <span className={`w-8 h-px ${rule}`} />
                <span className={`text-[10px] tracking-[0.35em] uppercase ${accent}`}>Featured Atelier Projects</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight">Selected commissions, <em className={`not-italic ${accent}`}>quietly placed.</em></h2>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 auto-rows-min">
            {projects.map((p, i) => (
              <motion.figure
                key={p.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
                transition={{ ...spring, delay: i * 0.07 }}
                className={`group relative col-span-12 ${p.span} overflow-hidden border ${card}`}
              >
                <img src={p.img} alt={p.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-105" style={{ filter: "grayscale(50%) brightness(0.72)" }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex items-end justify-between gap-6">
                  <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-700">
                    <div className="text-[9px] tracking-[0.3em] uppercase text-amber-200/70 mb-2">{p.cat}</div>
                    <h3 className="font-display text-xl md:text-2xl font-light text-white">{p.title}</h3>
                  </div>
                  <span className="w-10 h-10 grid place-items-center border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    <ArrowUpRight size={14} strokeWidth={1.2} />
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* CONFIGURATOR */}
      <Configurator
        muted={muted} text={text} accent={accent} rule={rule} card={card}
        isLight={isLight} isEmerald={isEmerald} primaryBtn={primaryBtn} subtle={subtle}
      />

      {/* CONSULTATION FORM */}
      <section id="consultation" className="relative mt-40">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <div className={`relative border backdrop-blur-xl p-10 md:p-16 overflow-hidden ${card}`}>
            <div aria-hidden className={`absolute -inset-px pointer-events-none ${isEmerald ? "shadow-[inset_0_0_80px_rgba(110,231,183,0.08)]" : "shadow-[inset_0_0_80px_rgba(217,180,99,0.07)]"}`} />
            <div className="flex flex-col gap-5 mb-12 relative">
              <div className="flex items-center gap-3">
                <span className={`w-8 h-px ${rule}`} />
                <span className={`text-[10px] tracking-[0.35em] uppercase ${accent}`}>Private Concierge</span>
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight">Request a Private <em className={`not-italic ${accent}`}>Atelier Session.</em></h2>
              <p className={`text-sm font-light leading-[1.9] max-w-lg ${muted}`}>
                Share a few notes on your residence and aspirations. A senior atelier curator will respond personally within 48 hours.
              </p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); alert("Atelier session requested. A curator will reach out shortly."); }} className="relative grid md:grid-cols-2 gap-x-10 gap-y-8">
              <Field label="Full Name" inputBase={inputBase} accent={accent}>
                <input required maxLength={120} type="text" placeholder="Your name" className={`w-full h-11 outline-none text-sm ${inputBase}`} />
              </Field>
              <Field label="WhatsApp" inputBase={inputBase} accent={accent}>
                <input required maxLength={32} type="tel" placeholder="+62 …" className={`w-full h-11 outline-none text-sm ${inputBase}`} />
              </Field>
              <Field label="City" inputBase={inputBase} accent={accent}>
                <input required maxLength={80} type="text" placeholder="Jakarta" className={`w-full h-11 outline-none text-sm ${inputBase}`} />
              </Field>
              <Field label="Property Type" inputBase={inputBase} accent={accent}>
                <select className={`w-full h-11 outline-none text-sm ${inputBase}`}>
                  <option>Private Residence</option><option>Penthouse</option><option>Villa</option><option>Executive Office</option><option>Hospitality</option>
                </select>
              </Field>
              <Field label="Preferred Fish Category" inputBase={inputBase} accent={accent}>
                <select className={`w-full h-11 outline-none text-sm ${inputBase}`}>
                  <option>Super Red Arowana</option><option>Show-Grade Discus</option><option>Exotic Predators</option><option>Reef Ecosystem</option><option>Curator's Choice</option>
                </select>
              </Field>
              <Field label="Budget Range" inputBase={inputBase} accent={accent}>
                <select className={`w-full h-11 outline-none text-sm ${inputBase}`}>
                  <option>USD 25K – 75K</option><option>USD 75K – 250K</option><option>USD 250K – 1M</option><option>USD 1M+</option>
                </select>
              </Field>
              <div className="md:col-span-2">
                <Field label="Desired Ecosystem Style" inputBase={inputBase} accent={accent}>
                  <textarea rows={3} maxLength={1000} placeholder="Architectural notes, materials, ambience…" className={`w-full outline-none text-sm py-2 resize-none ${inputBase}`} />
                </Field>
              </div>

              <div className="md:col-span-2 flex justify-end mt-4">
                <button type="submit" className={`group border px-10 h-14 flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase transition-colors duration-500 ${primaryBtn}`}>
                  Request Private Atelier Session
                  <ArrowUpRight size={14} strokeWidth={1.2} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({ label, children, inputBase, accent }: { label: string; children: React.ReactNode; inputBase: string; accent: string }) {
  void inputBase;
  return (
    <label className="flex flex-col gap-2">
      <span className={`text-[9px] tracking-[0.32em] uppercase ${accent}`}>{label}</span>
      {children}
    </label>
  );
}

// ───────── CONFIGURATOR ─────────
const configOptions = {
  size: ["Compact · 120cm", "Atelier · 180cm", "Grand · 240cm", "Imperial · 320cm"],
  glass: ["Low-Iron Clear", "Optiwhite Diamond", "Curved Panoramic"],
  light: ["Champagne Warm", "Editorial Daylight", "Emerald Caustic"],
  filter: ["Silent Sump Mk II", "Closed-loop Telemetry", "Reef Pro Triplex"],
  scape: ["Stone Cathedral", "Iwagumi Minimal", "Jungle Estuary", "Reef Composition"],
  fish: ["Super Red Arowana", "Show-Grade Discus", "Exotic Predators", "Reef Sanctuary"],
  cabinet: ["Smoked Oak", "Brushed Walnut", "Lacquered Onyx", "Travertine Stone"],
} as const;
type Cfg = { [K in keyof typeof configOptions]: typeof configOptions[K][number] };

function Configurator(props: { muted: string; text: string; accent: string; rule: string; card: string; isLight: boolean; isEmerald: boolean; primaryBtn: string; subtle: string }) {
  const { muted, text, accent, rule, card, isEmerald, primaryBtn, subtle } = props;
  const [cfg, setCfg] = useState<Cfg>({
    size: configOptions.size[1], glass: configOptions.glass[1], light: configOptions.light[0],
    filter: configOptions.filter[1], scape: configOptions.scape[0], fish: configOptions.fish[0], cabinet: configOptions.cabinet[1],
  });

  const previewImg = useMemo(() => {
    const map: Record<string, string> = {
      "Super Red Arowana": "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=1600",
      "Show-Grade Discus": "https://images.unsplash.com/photo-1520637836862-4d197d17c55a?auto=format&fit=crop&q=80&w=1600",
      "Exotic Predators": "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&q=80&w=1600",
      "Reef Sanctuary": "https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&q=80&w=1600",
    };
    return map[cfg.fish];
  }, [cfg.fish]);

  return (
    <section className="relative mt-40">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-5 mb-14 max-w-xl">
          <div className="flex items-center gap-3">
            <span className={`w-8 h-px ${rule}`} />
            <span className={`text-[10px] tracking-[0.35em] uppercase ${accent}`}>Ecosystem Configurator</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight">Compose your <em className={`not-italic ${accent}`}>private ecosystem.</em></h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <motion.div layout className={`lg:col-span-7 relative aspect-[16/11] overflow-hidden border ${card}`}>
            <motion.img key={previewImg} src={previewImg} alt="Preview"
              initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}
              className="absolute inset-0 w-full h-full object-cover" style={{ filter: cfg.light === "Editorial Daylight" ? "brightness(1.05) saturate(0.95)" : cfg.light === "Emerald Caustic" ? "hue-rotate(-12deg) saturate(1.1) brightness(0.85)" : "brightness(0.9) sepia(0.15)" }} />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-black/30" />
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end gap-6 flex-wrap">
              <div>
                <div className="text-[9px] tracking-[0.3em] uppercase text-amber-200/70">Live Preview</div>
                <div className="font-display text-2xl text-white">{cfg.size} · {cfg.fish}</div>
              </div>
              <div className="text-[10px] tracking-[0.28em] uppercase text-white/55 font-mono">{cfg.glass} · {cfg.cabinet}</div>
            </div>
          </motion.div>

          <div className={`lg:col-span-5 border p-8 backdrop-blur-xl ${card}`}>
            <div className="flex flex-col gap-6">
              {(Object.keys(configOptions) as (keyof typeof configOptions)[]).map((k) => (
                <div key={k} className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-[9px] tracking-[0.32em] uppercase ${accent}`}>{k}</span>
                    <span className={`text-[10px] font-mono ${subtle}`}>{cfg[k]}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {configOptions[k].map((opt) => {
                      const active = cfg[k] === opt;
                      return (
                        <button
                          key={opt}
                          onClick={() => setCfg((c) => ({ ...c, [k]: opt }))}
                          className={`text-[10px] tracking-[0.22em] uppercase px-3 h-9 border transition-all duration-500 ${active ? (isEmerald ? "border-emerald-300/60 text-emerald-100 bg-emerald-300/[0.08]" : "border-amber-300/60 text-amber-100 bg-amber-300/[0.06]") : "border-white/10 text-white/55 hover:border-white/30"} ${props.isLight && !active ? "border-stone-900/15 text-stone-600 hover:border-stone-900/40" : ""}`}
                        >
                          {active && <Check size={10} className="inline mr-1.5" strokeWidth={1.6} />}{opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <a href="#consultation" className={`mt-4 border px-6 h-12 flex items-center justify-center gap-3 text-[10px] tracking-[0.3em] uppercase ${primaryBtn}`}>
                Submit Composition to Atelier <ArrowUpRight size={12} strokeWidth={1.2} />
              </a>
              <p className={`text-[10px] leading-[1.7] ${muted}`}>
                Configurations are reviewed by a senior curator and refined during your private session.
              </p>
            </div>
          </div>
        </div>
        <div className={`mt-6 text-[10px] tracking-[0.28em] uppercase ${subtle}`}>{text ? "" : ""}Inspired by Tesla · Ferrari Atelier · Luxury Interior Studios</div>
      </div>
    </section>
  );
}
