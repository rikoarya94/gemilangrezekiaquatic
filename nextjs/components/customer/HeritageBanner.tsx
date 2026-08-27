"use client";

import { motion } from "framer-motion";
import { heritage, heritageArchiveImages } from "@/data/static-content";
import Image from "next/image";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export function HeritageBanner() {
  return (
    <section id="origin" className="relative py-32 md:py-44 bg-background overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 10%, rgba(180,140,80,0.06), transparent 50%), radial-gradient(ellipse at 80% 90%, rgba(180,140,80,0.04), transparent 50%)",
        }}
      />
      <div className="relative max-w-375 mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 mb-24 md:mb-32">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-primary/40" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">
                Heritage · Est. 2016
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-light text-foreground leading-[1.02] tracking-tight">
              The Origin of <em className="text-primary/90 not-italic">Gemilang Rezeki</em> Aquatic.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-sm md:text-base leading-loose text-foreground/55 font-light max-w-xl">
              Lahir dari passion mendalam terhadap ornamental fish langka dan ekosistem aquatic Indonesia.
              Selama hampir satu dekade, sang founder menelusuri perairan Kalimantan dan Kapuas, menyusun
              bloodline arsip, dan menyempurnakan filosofi tunggal —
              <em className="text-primary/80 not-italic"> menciptakan living aquatic masterpieces untuk ruang arsitektural kelas dunia.</em>
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-4.5 md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-primary/20 to-transparent" />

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
                <div className={`pl-12 md:pl-0 ${right ? "md:order-2 md:pl-16" : "md:pr-16 md:text-right"}`}>
                  <div className="flex flex-col gap-4">
                    <span className="text-[10px] tracking-[0.4em] uppercase text-primary/70">
                      Chapter 0{i + 1}
                    </span>
                    <div className="font-display text-5xl md:text-7xl font-light text-foreground/90 leading-none tracking-tight">
                      {h.year}
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-light text-primary/90 leading-tight">
                      {h.title}
                    </h3>
                    <p className="text-sm leading-[1.95] text-foreground/55 font-light max-w-md md:max-w-none">
                      {h.body}
                    </p>
                  </div>
                </div>

                <div className={`pl-12 md:pl-0 ${right ? "md:order-1" : ""}`}>
                  <div className="relative aspect-4/5 md:aspect-5/6 overflow-hidden border border-border">
                    <Image
                      src={heritageArchiveImages[i % heritageArchiveImages.length]}
                      alt={h.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover opacity-70 grayscale-40 hover:grayscale-0 hover:opacity-90 transition-all duration-1400"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/30" />
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[9px] tracking-[0.3em] uppercase text-muted-foreground">
                      <span>Archive · {h.year}</span>
                      <span>GRA</span>
                    </div>
                  </div>
                </div>

                <div className="absolute top-2 left-3 md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full border border-primary/60 bg-background">
                  <div className="absolute inset-1 rounded-full bg-primary/70" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
