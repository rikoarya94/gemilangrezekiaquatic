"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Gem, ShieldCheck, Heart, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { ...spring, delay: i * 0.1 },
  }),
};

const differenceCards = [
  { icon: Gem, title: "Museum-Grade Selection", text: "Only exceptional specimens become part of our collection." },
  { icon: Heart, title: "Collector Concierge", text: "Private guidance before, during, and after acquisition." },
  { icon: ShieldCheck, title: "Ethical Curation", text: "Health, genetics, and provenance before beauty." },
  { icon: Sparkles, title: "Architectural Integration", text: "Creating living masterpieces that become part of extraordinary spaces." },
];

const gallery = [
  { title: "Super Red Arowana", src: "/heritage/gallery_arowana.png" },
  { title: "Champion Ranchu", src: "/heritage/gallery_ranchu.png" },
  { title: "Elite Freshwater Stingray", src: "/heritage/gallery_stingray.png" },
  { title: "Exhibition Grade Discus", src: "/heritage/gallery_discus.png" },
  { title: "Champion Nishikigoi", src: "/heritage/gallery_nishikigoi.png" },
  { title: "Premium Betta", src: "/heritage/gallery_betta.png" },
];

export function AboutClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <main ref={containerRef} className="bg-[#F8F6F2] text-[#1A1918] min-h-screen font-sans selection:bg-[#A9844A]/20">

      {/* 1. HERO */}
      <section className="relative h-[90vh] w-full flex flex-col justify-end px-6 md:px-12 pb-24 overflow-hidden">
        <motion.img
          style={{ y }}
          src="/about/hero.png"
          alt="Luxury Aquatic Gallery"
          className="absolute inset-0 w-full h-[120%] object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F8F6F2] via-[#F8F6F2]/30 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="max-w-3xl">
            <motion.h1
              custom={0} initial="hidden" animate="visible" variants={fadeUp}
              className="font-display text-5xl md:text-7xl lg:text-[6rem] leading-[1.05] tracking-tight text-[#1A1918] mb-8"
            >
              Beyond Ornamental Fish.<br />
              <span className="text-[#A9844A]">We Curate Living Masterpieces.</span>
            </motion.h1>
            <motion.p
              custom={1} initial="hidden" animate="visible" variants={fadeUp}
              className="text-[#5A5753] font-light text-lg md:text-xl leading-relaxed max-w-xl"
            >
              Gemilang Rezeki Aquatic exists to preserve extraordinary bloodlines, curate collector-grade specimens, and create timeless aquatic experiences where nature, craftsmanship, and architecture become one.
            </motion.p>
          </div>

          <motion.div
            custom={2} initial="hidden" animate="visible" variants={fadeUp}
            className="hidden md:flex flex-col items-center gap-4 text-[#A9844A]"
          >
            <span className="text-[9px] tracking-[0.3em] uppercase rotate-90 translate-y-8">Scroll</span>
            <ArrowDown strokeWidth={1} size={16} className="mt-12 animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* 2. OUR PHILOSOPHY */}
      <section className="py-32 px-6 md:px-12 bg-white border-b border-[#D8D2C4]/50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ ...spring, duration: 1.5 }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-6 block font-semibold">Our Philosophy</span>
            <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-10 leading-[1.1]">Luxury is never created overnight.</h2>
            <div className="space-y-6 text-[#5A5753] font-light leading-relaxed text-lg">
              <p>
                Every specimen represents years of selective breeding, uncompromising standards, and a commitment to preserving nature's finest living masterpieces.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative aspect-[4/5] lg:aspect-square overflow-hidden border border-[#D8D2C4]"
          >
            <img src="/about/philosophy.png" alt="Premium Collector" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* 3. OUR DIFFERENCE */}
      <section className="py-32 px-6 md:px-12 bg-[#F8F6F2]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-6 block font-semibold">The Standard</span>
            <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-6">Our Difference</h2>
            <div className="w-12 h-px bg-[#A9844A]" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {differenceCards.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ ...spring, delay: i * 0.1 }}
                className="bg-white p-10 md:p-14 border border-[#D8D2C4]/50 flex flex-col items-start gap-8 hover:shadow-xl hover:shadow-black/5 transition-shadow duration-500"
              >
                <div className="shrink-0 w-16 h-16 rounded-full border border-[#A9844A]/30 flex items-center justify-center bg-[#F8F6F2]">
                  <val.icon strokeWidth={1.5} size={24} className="text-[#A9844A]" />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-[#1A1918] mb-4">{val.title}</h3>
                  <p className="text-[#5A5753] font-light leading-relaxed">{val.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR VISION */}
      <section className="py-40 px-6 md:px-12 bg-white flex flex-col items-center justify-center text-center border-y border-[#D8D2C4]/50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={spring}
          className="max-w-5xl mx-auto"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-8 block font-semibold">Our Vision</span>
          <blockquote className="font-display text-4xl md:text-6xl text-[#A9844A] italic leading-tight">
            "We aspire to become Southeast Asia's most prestigious destination for luxury ornamental fish and bespoke aquatic experiences."
          </blockquote>
        </motion.div>
      </section>

      {/* 5. LIVING MASTERPIECES */}
      <section className="py-32 px-6 md:px-12 bg-[#F8F6F2]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-6 block font-semibold">The Collection</span>
            <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-6">Living Masterpieces</h2>
            <div className="w-12 h-px bg-[#A9844A]" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gallery.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ ...spring, delay: i * 0.1 }}
                className="group relative aspect-square overflow-hidden bg-white border border-[#D8D2C4]"
              >
                <img src={item.src} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="font-display text-xl text-white">{item.title}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR COMMITMENT (BY THE NUMBERS) */}
      <section className="py-32 px-6 md:px-12 bg-white border-y border-[#D8D2C4]/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.1 }}
              className="flex flex-col items-center text-center p-8 bg-[#F8F6F2] border border-[#D8D2C4]"
            >
              <span className="font-display text-4xl lg:text-5xl text-[#A9844A] mb-4">12+</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#5A5753]">Years of Experience</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.2 }}
              className="flex flex-col items-center text-center p-8 bg-[#F8F6F2] border border-[#D8D2C4]"
            >
              <span className="font-display text-4xl lg:text-5xl text-[#A9844A] mb-4">500+</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#5A5753]">Curated Premium Specimens</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.3 }}
              className="flex flex-col items-center text-center p-8 bg-[#F8F6F2] border border-[#D8D2C4]"
            >
              <span className="font-display text-4xl lg:text-5xl text-[#A9844A] mb-4">98%</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#5A5753]">Collector Satisfaction</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.4 }}
              className="flex flex-col items-center text-center p-8 bg-[#F8F6F2] border border-[#D8D2C4]"
            >
              <span className="font-display text-4xl lg:text-5xl text-[#A9844A] mb-4">18</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#5A5753]">Exclusive Bloodlines</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. FOOTER CTA */}
      <section className="py-40 px-6 md:px-12 bg-[#F8F6F2] text-center border-t border-[#D8D2C4]">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <div className="w-12 h-px bg-[#A9844A] mb-12" />
          <h2 className="font-display text-5xl md:text-6xl text-[#1A1918] mb-8 leading-[1.1]">Begin Your Journey with Living Masterpieces</h2>
          <p className="text-[#5A5753] font-light text-lg mb-12">
            Whether you seek a collector-grade specimen or a bespoke aquatic gallery, our concierge is ready to assist.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto">
            <Link href="/products" className="group h-14 px-10 flex items-center justify-center gap-3 bg-[#A9844A] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#8F6D3B] transition-all duration-500 w-full sm:w-auto">
              Explore Collection
            </Link>
            <Link href="/atelier" className="group h-14 px-10 flex items-center justify-center gap-3 border border-[#A9844A] text-[#A9844A] text-[11px] tracking-[0.2em] uppercase hover:bg-[#A9844A] hover:text-[#A9844A] bg-transparent transition-all duration-500 w-full sm:w-auto">
              Speak With Our Concierge
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
