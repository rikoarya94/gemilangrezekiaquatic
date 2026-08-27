"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Heart, Shield, Award, Users } from "lucide-react";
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

const timeline = [
  { step: "01", title: "The Beginning", desc: "Our journey started as a private pursuit of perfection, sourcing only the rarest aquatic life." },
  { step: "02", title: "Building Trust", desc: "We established uncompromising standards for authenticity, health, and provenance." },
  { step: "03", title: "Curating Excellence", desc: "Collaborating with master breeders to preserve extraordinary, elite bloodlines." },
  { step: "04", title: "Collector Community", desc: "Fostering a private network of discerning collectors and enthusiasts." },
  { step: "05", title: "The Future", desc: "Continuing our legacy as the pinnacle of luxury aquatic experiences." },
];

const values = [
  { icon: Shield, title: "Museum Quality", text: "Every specimen and ecosystem meets the exacting standards of a private gallery." },
  { icon: Heart, title: "Ethical Breeding", text: "Working closely with master breeders who prioritize health, sustainability, and genetics." },
  { icon: Users, title: "Collector Concierge", text: "Providing white-glove service, from private viewing to lifetime aftercare." },
  { icon: Award, title: "Living Masterpieces", text: "Curating life forms that transcend the ordinary and define timeless beauty." },
];

const gallery = [
  { title: "Super Red Arowana", src: "/heritage/gallery_arowana.png" },
  { title: "Champion Ranchu", src: "/heritage/gallery_ranchu.png" },
  { title: "Elite Freshwater Stingray", src: "/heritage/gallery_stingray.png" },
  { title: "Exhibition Grade Discus", src: "/heritage/gallery_discus.png" },
  { title: "Champion Nishikigoi", src: "/heritage/gallery_nishikigoi.png" },
  { title: "Premium Betta", src: "/heritage/gallery_betta.png" },
];

export function HeritageClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <main ref={containerRef} className="bg-[#F8F6F2] text-[#2A2825] min-h-screen font-sans selection:bg-[#A9844A]/20">

      {/* 1. HERO */}
      <section className="relative h-[90vh] w-full flex flex-col justify-end px-6 md:px-12 pb-24 overflow-hidden">
        <motion.img
          style={{ y }}
          src="/heritage/hero.png"
          alt="Luxury Aquatic Gallery"
          className="absolute inset-0 w-full h-[120%] object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F8F6F2] via-[#F8F6F2]/30 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="max-w-3xl">
            <motion.span
              custom={0} initial="hidden" animate="visible" variants={fadeUp}
              className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-8 block font-semibold"
            >
              Our Heritage
            </motion.span>
            <motion.h1
              custom={1} initial="hidden" animate="visible" variants={fadeUp}
              className="font-display text-5xl md:text-7xl lg:text-[6rem] leading-[1.05] tracking-tight text-[#1A1918] mb-8"
            >
              Where Passion Becomes Legacy
            </motion.h1>
            <motion.p
              custom={2} initial="hidden" animate="visible" variants={fadeUp}
              className="text-[#5A5753] font-light text-lg md:text-xl leading-relaxed max-w-xl"
            >
              For years we have carefully curated exceptional ornamental fish, preserving extraordinary bloodlines while creating collector experiences inspired by the world's finest luxury maisons.
            </motion.p>
          </div>

          <motion.div
            custom={3} initial="hidden" animate="visible" variants={fadeUp}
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
            <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-10 leading-[1.1]">Our Philosophy</h2>
            <div className="space-y-6 text-[#5A5753] font-light leading-relaxed text-lg">
              <p>
                Every living masterpiece deserves an environment worthy of its rarity. We believe true luxury is not measured by price, but by craftsmanship, patience, provenance, and timeless beauty.
              </p>
              <p>
                Our bespoke aquatic galleries combine architectural precision, museum-quality life support systems, and luxury craftsmanship to create environments where beauty, tranquillity, and biology exist in perfect harmony.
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
            <img src="/heritage/philosophy.png" alt="Premium Aquarium Interior" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* 3. OUR JOURNEY */}
      <section className="py-32 px-6 md:px-12 bg-[#F8F6F2]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-24">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-6 block font-semibold">The Journey</span>
            <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-6">Our Journey</h2>
            <div className="w-12 h-px bg-[#A9844A] mx-auto" />
          </div>

          <div className="relative">
            <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-px bg-[#D8D2C4] md:-translate-x-1/2" />
            
            {timeline.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={spring}
                className={`relative flex flex-col md:flex-row items-start mb-20 last:mb-0 ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="absolute left-[11px] md:left-1/2 w-[9px] h-[9px] bg-[#A9844A] rounded-full top-2 md:-translate-x-1/2 ring-4 ring-[#F8F6F2]" />
                
                <div className={`pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pl-16" : "md:pr-16 md:text-right"}`}>
                  <h3 className="font-display text-3xl text-[#1A1918] mb-4">{step.title}</h3>
                  <p className="text-[#5A5753] font-light leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BY THE NUMBERS */}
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
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#5A5753]">Premium Specimens Curated</span>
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

      {/* 5. OUR VALUES */}
      <section className="py-32 px-6 md:px-12 bg-[#F8F6F2]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-6 block font-semibold">Standards</span>
            <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-6">Our Values</h2>
            <div className="w-12 h-px bg-[#A9844A]" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((val, i) => (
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

      {/* 6. CURATED GALLERY */}
      <section className="py-32 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-6 block font-semibold">The Collection</span>
            <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-6">Curated Gallery</h2>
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
                className="group relative aspect-square overflow-hidden bg-[#F8F6F2] border border-[#D8D2C4]"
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

      {/* 7. FOOTER CTA */}
      <section className="py-40 px-6 md:px-12 bg-[#F8F6F2] text-center border-t border-[#D8D2C4]">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <div className="w-12 h-px bg-[#A9844A] mb-12" />
          <h2 className="font-display text-5xl md:text-6xl text-[#1A1918] mb-8 leading-[1.1]">Begin Your Collection</h2>
          <p className="text-[#5A5753] font-light text-lg mb-12">
            Discover extraordinary living masterpieces curated exclusively for discerning collectors.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto">
            <Link href="/products" className="group h-14 px-10 flex items-center justify-center gap-3 bg-[#A9844A] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#8F6D3B] transition-all duration-500 w-full sm:w-auto">
              Explore the Collection
            </Link>
            <Link href="/atelier" className="group h-14 px-10 flex items-center justify-center gap-3 border border-[#A9844A] text-[#A9844A] text-[11px] tracking-[0.2em] uppercase hover:bg-[#A9844A] hover:text-white transition-all duration-500 w-full sm:w-auto">
              Speak With Our Concierge
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
