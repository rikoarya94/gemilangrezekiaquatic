import { motion } from "framer-motion";
import { heritage } from "../data/products";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

const archive = [
  "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=900",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=900",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=900",
  "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=900",
  "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=900",
  "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=900",
];

export function Heritage() {
  return (
    <section id="origin" className="relative py-32 md:py-44 bg-black overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 10%, rgba(180,140,80,0.06), transparent 50%), radial-gradient(ellipse at 80% 90%, rgba(180,140,80,0.04), transparent 50%)",
        }}
      />
      <div className="relative max-w-[1500px] mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 mb-24 md:mb-32">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-amber-300/40" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">
                Heritage · Est. 2016
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-light text-white leading-[1.02] tracking-tight">
              The Origin of <em className="text-amber-200/90 not-italic">Gemilang Rezeki</em> Aquatic.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-sm md:text-base leading-[2] text-white/55 font-light max-w-xl">
              Lahir dari passion mendalam terhadap ornamental fish langka dan ekosistem aquatic Indonesia.
              Selama hampir satu dekade, sang founder menelusuri perairan Kalimantan dan Kapuas, menyusun
              bloodline arsip, dan menyempurnakan filosofi tunggal —
              <em className="text-amber-100/80 not-italic"> menciptakan living aquatic masterpieces untuk ruang arsitektural kelas dunia.</em>
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber-300/20 to-transparent" />

          {heritage.map((h, i) => {
            const right = i % 2 === 1;
            return (
              <motion.div
                key={h.year}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ ...spring, delay: 0.05 * i }}
                className="relative grid md:grid-cols-2 gap-8 md:gap-16 pb-20 md:pb-32 last:pb-0"
              >
                <div
                  className={`pl-12 md:pl-0 ${
                    right ? "md:order-2 md:pl-16" : "md:pr-16 md:text-right"
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <span className="text-[10px] tracking-[0.4em] uppercase text-amber-200/70">
                      Chapter 0{i + 1}
                    </span>
                    <div className="font-display text-5xl md:text-7xl font-light text-white/90 leading-none tracking-tight">
                      {h.year}
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-light text-amber-100/90 leading-tight">
                      {h.title}
                    </h3>
                    <p className="text-sm leading-[1.95] text-white/55 font-light max-w-md md:max-w-none">
                      {h.body}
                    </p>
                  </div>
                </div>

                <div className={`pl-12 md:pl-0 ${right ? "md:order-1" : ""}`}>
                  <div className="relative aspect-[4/5] md:aspect-[5/6] overflow-hidden border border-white/[0.06]">
                    <img
                      src={archive[i % archive.length]}
                      alt={h.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-70 grayscale-[40%] hover:grayscale-0 hover:opacity-90 transition-all duration-[1400ms]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[9px] tracking-[0.3em] uppercase text-white/60">
                      <span>Archive · {h.year}</span>
                      <span>GRA</span>
                    </div>
                  </div>
                </div>

                <div
                  className={`absolute top-2 left-[12px] md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full border border-amber-300/60 bg-black`}
                >
                  <div className="absolute inset-1 rounded-full bg-amber-300/70" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
