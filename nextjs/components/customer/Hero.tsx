"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Cpu } from "lucide-react";
import Link from "next/link";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export function Hero({ heroImage }: { heroImage?: string | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section 
      ref={ref} 
      className="relative min-h-screen w-full overflow-hidden bg-[#050505] text-white flex items-center pt-20"
    >
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Gradients to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent z-10 hidden md:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent z-10 md:hidden" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 to-transparent h-48 z-10" />
        
        {/* Subtle radial glow */}
        <div 
          className="absolute inset-0 opacity-40 z-10" 
          style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(200,155,91,0.1), transparent 60%)" }} 
        />
        
        {/* Cinematic Hero Image */}
        <motion.img
          src={heroImage || "/fish/arowana-hero.png"}
          alt="Premium Specimen"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ y }}
          className="absolute right-0 top-0 w-full h-full md:w-[75%] object-cover md:object-contain md:object-right opacity-95 mix-blend-lighten"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center min-h-[70vh]">
        <div className="flex flex-col gap-8 md:gap-10 max-w-xl">
          
          {/* Top Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.1 }}
            className="flex items-center gap-3"
          >
            <span className="w-8 h-px bg-[#c89b5b]" />
            <span className="text-[10px] md:text-[11px] tracking-[0.35em] uppercase text-[#c89b5b]">
              Specimen Vault Edition 2026
            </span>
          </motion.div>

          {/* Headline */}
          <h1 className="font-display font-light leading-[1.1] text-[clamp(2.8rem,5vw,5rem)] tracking-tight text-white">
            <span className="block overflow-hidden">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ ...spring, delay: 0.2 }}>
                Where Natures
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ ...spring, delay: 0.3 }}>
                Become a
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span className="block text-[#c89b5b]" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ ...spring, delay: 0.4 }}>
                Masterpiece
              </motion.span>
            </span>
          </h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-sm md:text-base leading-[1.9] font-light text-zinc-300 max-w-md"
          >
            Setiap spesimen dipilih bukan hanya karena keindahannya, tetapi juga karena silsilah, kualitas, dan keunikannya. Sebuah koleksi hidup yang menghadirkan kemewahan alami ke dalam ruang Anda.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.95 }}
            className="flex flex-wrap gap-4 mt-2"
          >
            <Link
              href="/products"
              className="group relative overflow-hidden bg-[#c89b5b] px-8 h-14 flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-[#050505] font-medium hover:bg-[#b5894b] transition-colors duration-500"
            >
              <span className="relative z-10">Lihat Koleksi</span>
              <ArrowUpRight size={14} strokeWidth={1.5} className="relative z-10" />
            </Link>
            <Link
              href="/atelier"
              className="border border-[#c89b5b]/40 bg-transparent px-8 h-14 flex items-center text-[11px] tracking-[0.3em] uppercase text-white hover:border-[#c89b5b] hover:bg-[#c89b5b]/10 transition-colors duration-500"
            >
              Konsultasi Ahli
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      
      {/* Specimen No (Bottom Center) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-6 md:left-1/2 md:-translate-x-1/2 flex flex-col items-start md:items-center z-30"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-zinc-500">Specimen No.</span>
        <div className="text-xl md:text-2xl font-display font-light text-[#c89b5b] tracking-wider mt-1">01 / 12</div>
      </motion.div>

      {/* Fish Origin & Species (Right Side, Above Microchip) */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="hidden md:flex absolute bottom-28 right-12 flex-col items-end text-right z-30"
      >
        <h3 className="text-[11px] tracking-[0.3em] uppercase text-[#c89b5b] mb-1">Super Red Arowana</h3>
        <p className="text-[13px] font-serif italic text-zinc-400 mb-2">Scleropages formosus</p>
        <p className="text-[9px] tracking-[0.3em] uppercase text-zinc-500">Origin : Indonesia</p>
      </motion.div>

      {/* Microchip Badge (Bottom Right) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 right-6 md:right-12 flex items-center gap-4 px-5 py-3 border border-white/10 bg-[#050505]/40 backdrop-blur-md z-30"
      >
        <Cpu size={16} strokeWidth={1} className="text-[#c89b5b]" />
        <div className="flex flex-col">
          <span className="text-[8px] tracking-[0.3em] uppercase text-zinc-500 mb-0.5">Microchip</span>
          <span className="text-[10px] tracking-[0.2em] font-mono text-white">AX-AR-0042</span>
        </div>
      </motion.div>

    </section>
  );
}
