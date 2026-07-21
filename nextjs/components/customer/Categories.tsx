"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { categories } from "@/data/static-content";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export function Categories() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-32 md:py-40 bg-black">
      <div className="max-w-375 mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-6 mb-16 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-amber-300/40" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">
              Category Manifesto
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-white leading-[1.1] tracking-tight">
            Four disciplines. <em className="text-amber-200/90 not-italic">One standard.</em>
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-2 h-130 md:h-160">
          {categories.map((c, i) => (
            <motion.div
              key={c.label}
              onMouseEnter={() => setActive(i)}
              animate={{ flex: active === i ? 3 : 1 }}
              transition={spring}
              className="relative overflow-hidden cursor-pointer border border-white/5 group"
            >
              <img
                src={c.img}
                alt={c.label}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-1400"
                style={{ filter: active === i ? "grayscale(0%) brightness(0.7)" : "grayscale(80%) brightness(0.4)" }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />
              <div className="relative h-full p-6 md:p-10 flex flex-col justify-between">
                <span className="text-[9px] tracking-[0.35em] uppercase text-amber-200/80">{c.no}</span>
                <div className="flex flex-col gap-4">
                  <h3
                    className={`font-display font-light text-white leading-tight transition-all duration-700 ${
                      active === i ? "text-3xl md:text-5xl" : "text-xl md:text-2xl"
                    }`}
                    style={active !== i ? { writingMode: "vertical-rl", transform: "rotate(180deg)" } : undefined}
                  >
                    {c.label}
                  </h3>
                  <motion.p
                    animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : 10 }}
                    transition={{ ...spring, delay: active === i ? 0.15 : 0 }}
                    className="text-sm text-white/60 max-w-md font-light leading-relaxed"
                  >
                    {c.desc}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
