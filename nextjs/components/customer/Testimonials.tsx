"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/data/static-content";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export function Testimonials() {
  return (
    <section className="relative py-32 md:py-40 bg-background border-t border-border">
      <div className="max-w-375 mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-6 mb-16 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-primary/40" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">
              Collector Review Vault
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground leading-[1.1] tracking-tight">
            Trusted by the world&apos;s most discreet <em className="text-primary/90 not-italic">estates</em>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ ...spring, delay: i * 0.1 }}
              className={`flex flex-col gap-8 p-8 md:p-10 border border-border bg-background/40 ${i === 1 ? "md:translate-y-8" : ""
                }`}
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} size={12} strokeWidth={1} className="text-primary/70" fill="currentColor" />
                ))}
              </div>
              <blockquote className="font-display text-xl md:text-2xl text-foreground/85 font-light leading-snug">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="pt-6 border-t border-border">
                <div className="text-sm text-foreground/90 font-light">{t.name}</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground/70 mt-1">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
