"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export function Ecosystems() {
  return (
    <section id="ecosystems" className="relative py-32 md:py-40 bg-background">
      <div className="max-w-375 mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={spring}
          className="relative aspect-4/5 overflow-hidden border border-border"
        >
          <img
            src="/atelier/luxury_ecosystem.png"
            alt="Gemilang Rezeki Aquatic Luxury Ecosystem"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-tr from-black/60 via-transparent to-black/30" />
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div>
              <span className="text-[9px] tracking-[0.3em] uppercase text-primary/70">Atelier Edition</span>
              <div className="text-3xl font-display font-light text-foreground">01 / 12</div>
            </div>
            <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground">Jakarta · Bali</span>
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
            <span className="w-8 h-px bg-primary/40" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">
              The Bespoke Atelier
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground leading-[1.1] tracking-tight">
            Where Living Masterpieces Meet Timeless Architecture
          </h2>
          <div className="flex flex-col gap-4 text-sm leading-[1.9] text-foreground/55 max-w-lg font-light">
            <p>Every ecosystem is individually conceived to elevate collector-grade ornamental fish into the centrepiece of exceptional living spaces.</p>
            <p>Our bespoke aquatic galleries combine architectural precision, museum-quality life support systems, and luxury craftsmanship to create environments where beauty, tranquillity, and biology exist in perfect harmony.</p>
          </div>

          <ul className="flex flex-col gap-3 pt-4">
            {[
              "Museum-grade crystal-clear water",
              "Whisper-quiet filtration architecture",
              "Circadian lighting designed for each species",
              "Bespoke integration into luxury residences",
              "White-glove installation & concierge support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-4 text-sm text-muted-foreground font-light">
                <Check size={14} strokeWidth={1.2} className="text-primary/80 shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <Link
            href="/atelier#consultation"
            className="self-start mt-4 border border-border px-8 h-14 flex items-center text-[11px] tracking-[0.3em] uppercase text-foreground/80 hover:border-primary/40 hover:text-primary transition-all duration-500"
          >
            Request Private Consultation
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
