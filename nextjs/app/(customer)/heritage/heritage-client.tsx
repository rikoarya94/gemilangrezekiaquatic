"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Fingerprint, Activity, Heart, Eye, Sparkles, Gem, ShieldCheck, Handshake, Medal, Globe, History, ArrowRight } from "lucide-react";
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

const curationCards = [
  { icon: Fingerprint, title: "Genetics", desc: "Verifying absolute genetic purity and pristine lineage." },
  { icon: History, title: "Bloodline", desc: "Tracing ancestry to renowned master breeders." },
  { icon: Activity, title: "Health", desc: "Rigorous quarantine and aquatic veterinary certification." },
  { icon: Eye, title: "Beauty", desc: "Selecting for flawless scale formation and vibrant coloration." },
  { icon: Heart, title: "Character", desc: "Observing temperament, swimming posture, and presence." },
  { icon: Gem, title: "Collector Value", desc: "Assessing long-term prestige and investment potential." },
];

const valueCards = [
  { icon: ShieldCheck, title: "Authenticity", text: "Every specimen is DNA-certified and fully documented, ensuring unequivocal provenance." },
  { icon: Handshake, title: "Integrity", text: "We operate with absolute transparency in sourcing, pricing, and health declarations." },
  { icon: Medal, title: "Excellence", text: "We accept nothing short of perfection in our curation and architectural integrations." },
  { icon: Globe, title: "Stewardship", text: "Committed to ethical sourcing, sustainable breeding, and the preservation of rare species." },
  { icon: Sparkles, title: "Collector First", text: "A lifelong dedication to the success and vitality of your private living collection." },
];

const timeline = [
  "Discover",
  "Consultation",
  "Private Selection",
  "Delivery",
  "Lifetime Support",
];

export function HeritageClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <main ref={containerRef} className="bg-[#F8F6F2] text-[#2A2825] min-h-screen font-sans selection:bg-[#A9844A]/20">

      {/* 1. HERO */}
      <section className="relative h-screen w-full flex flex-col justify-end px-6 md:px-12 pb-24 overflow-hidden bg-black">
        <motion.img
          style={{ y }}
          src="https://images.unsplash.com/photo-1596484552834-6a58f850d0d7?auto=format&fit=crop&q=80&w=2400"
          alt="Luxury Aquatic Gallery"
          className="absolute inset-0 w-full h-[120%] object-cover opacity-60 mix-blend-luminosity grayscale-[30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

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
              className="font-display text-5xl md:text-7xl lg:text-[6rem] leading-[1.05] tracking-tight text-white mb-8"
            >
              The Heritage of Gemilang Rezeki
            </motion.h1>
            <motion.p
              custom={2} initial="hidden" animate="visible" variants={fadeUp}
              className="text-[#D8D2C4] font-light text-lg md:text-xl leading-relaxed max-w-xl"
            >
              Every living masterpiece carries a story.<br />So does the house that carefully curates them.
            </motion.p>
          </div>

          <motion.div
            custom={3} initial="hidden" animate="visible" variants={fadeUp}
            className="hidden md:flex flex-col items-center gap-4 text-white/50"
          >
            <span className="text-[9px] tracking-[0.3em] uppercase rotate-90 translate-y-8">Scroll</span>
            <ArrowDown strokeWidth={1} size={16} className="mt-12 animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* 2. OUR BEGINNING */}
      <section className="py-32 px-6 md:px-12 bg-[#F8F6F2]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ ...spring, duration: 1.5 }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-6 block font-semibold">Our Beginning</span>
            <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-10 leading-[1.1]">Where Passion Became Purpose</h2>
            <div className="space-y-6 text-[#5A5753] font-light leading-relaxed text-lg">
              <p>
                Gemilang Rezeki Aquatic was born not as a commercial endeavor, but as a private pursuit of perfection. What began as a personal fascination with the prehistoric elegance of the Super Red Arowana and the mesmerizing colors of Nishikigoi soon evolved into a lifelong devotion to rare aquatic life.
              </p>
              <p>
                We traveled across continents—from the pristine breeding ponds of Japan to the remote Amazon basin and the specialized farms of Indonesia—seeking out the world’s most exceptional specimens. Along the way, we realized that true collectors shared our exact frustration: a market flooded with compromises, where authenticity was scarce and world-class quality was almost impossible to verify.
              </p>
              <p>
                Thus, Gemilang Rezeki Aquatic was established. A private sanctuary dedicated to curating, authenticating, and delivering only the finest living masterpieces to those who understand that true luxury cannot be mass-produced.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative aspect-[3/4] lg:aspect-square overflow-hidden"
          >
            <img src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1400" alt="Master Breeder" className="absolute inset-0 w-full h-full object-cover grayscale-[20%]" />
          </motion.div>
        </div>
      </section>

      {/* 3. OUR PHILOSOPHY */}
      <section className="py-40 px-6 md:px-12 bg-white flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={spring}
          className="max-w-4xl mx-auto"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-8 block font-semibold">Our Philosophy</span>
          <h2 className="font-display text-4xl md:text-5xl text-[#1A1918] mb-12">Luxury is Measured by Standards.</h2>
          <p className="text-[#5A5753] font-light leading-relaxed text-xl max-w-2xl mx-auto mb-20">
            True luxury is not defined by quantity, but by uncompromising quality, endless patience, verified authenticity, and responsible curation. We do not sell fish; we curate living art.
          </p>
          <blockquote className="font-display text-4xl md:text-6xl text-[#A9844A] italic leading-tight">
            "True rarity is never accidental."
          </blockquote>
        </motion.div>
      </section>

      {/* 4. THE ART OF CURATION */}
      <section className="py-32 px-6 md:px-12 bg-[#1A1918] text-[#F8F6F2]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-6 block font-semibold">The Standard</span>
            <h2 className="font-display text-4xl md:text-6xl text-white mb-6">The Art of Curation</h2>
            <div className="w-12 h-px bg-[#A9844A]" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {curationCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ ...spring, delay: i * 0.1 }}
                className="group p-10 border border-white/10 hover:border-[#A9844A]/50 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2"
              >
                <card.icon strokeWidth={1} size={40} className="text-[#A9844A] mb-8 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="font-display text-2xl text-white mb-4">{card.title}</h3>
                <p className="text-[#D8D2C4] font-light leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR VALUES */}
      <section className="py-32 px-6 md:px-12 bg-[#F8F6F2]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-6">Our Values</h2>
            <div className="w-12 h-px bg-[#A9844A]" />
          </div>

          <div className="flex flex-col gap-8">
            {valueCards.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ ...spring, delay: i * 0.1 }}
                className="bg-white p-10 md:p-14 border border-[#D8D2C4]/50 flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-16 hover:shadow-xl hover:shadow-black/5 transition-shadow duration-500"
              >
                <div className="shrink-0 w-20 h-20 rounded-full border border-[#A9844A]/30 flex items-center justify-center bg-[#F8F6F2]">
                  <val.icon strokeWidth={1} size={32} className="text-[#A9844A]" />
                </div>
                <div>
                  <h3 className="font-display text-3xl text-[#1A1918] mb-4">{val.title}</h3>
                  <p className="text-[#5A5753] font-light leading-relaxed md:text-lg">{val.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. THE COLLECTOR EXPERIENCE */}
      <section className="py-32 px-6 md:px-12 bg-white border-y border-[#D8D2C4]/50">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-6 block font-semibold">The Process</span>
          <h2 className="font-display text-4xl md:text-5xl text-[#1A1918] mb-20">The Collector Experience</h2>

          <div className="flex flex-col md:flex-row items-center justify-between relative max-w-5xl mx-auto">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-[#D8D2C4] -translate-y-1/2" />

            {timeline.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...spring, delay: i * 0.1 }}
                className="relative z-10 flex flex-col items-center mb-12 md:mb-0 last:mb-0"
              >
                <div className="w-12 h-12 rounded-full bg-white border border-[#A9844A] flex items-center justify-center text-[10px] tracking-widest text-[#A9844A] mb-6 font-semibold">
                  0{i + 1}
                </div>
                <h3 className="font-display text-xl text-[#1A1918]">{step}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR COMMITMENT */}
      <section className="py-32 px-6 md:px-12 bg-[#F8F6F2]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-12 leading-[1.1]">A Legacy Built One Collection at a Time</h2>
          <div className="space-y-6 text-[#5A5753] font-light leading-relaxed text-lg text-left md:text-center">
            <p>
              When you acquire a specimen from Gemilang Rezeki Aquatic, you are not simply making a purchase—you are entering into a long-term partnership. We believe our responsibility does not end at delivery; it begins there.
            </p>
            <p>
              We are unconditionally committed to the ethical sourcing of our species, the absolute transparency of our provenance, and the lifelong success of your ecosystem. Our master aquascapers, veterinary partners, and dedicated concierges stand ready to support your collection for years to come.
            </p>
          </div>
        </div>
      </section>

      {/* 8. CINEMATIC QUOTE */}
      <section className="py-40 px-6 md:px-12 bg-[#1A1918] flex items-center justify-center text-center overflow-hidden relative">
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#A9844A]/10 to-transparent opacity-30" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative z-10 max-w-5xl mx-auto"
        >
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-white leading-tight italic">
            Some masterpieces are painted.<br />
            Some are sculpted.<br />
            <span className="text-[#A9844A] not-italic mt-6 block">Ours are alive.</span>
          </h2>
        </motion.div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="py-40 px-6 md:px-12 bg-white text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <div className="w-12 h-px bg-[#A9844A] mb-12" />
          <h2 className="font-display text-5xl md:text-6xl text-[#1A1918] mb-8 leading-[1.1]">Begin Your Collection Journey</h2>
          <p className="text-[#5A5753] font-light text-lg mb-12">
            Discover a collection thoughtfully curated for discerning collectors who appreciate exceptional craftsmanship and timeless beauty.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Link href="/products" className="group h-14 px-10 flex items-center justify-center gap-3 bg-[#A9844A] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#8F6D3B] transition-all duration-500 w-full sm:w-auto">
              Explore Collections
            </Link>
            <Link href="/atelier" className="group h-14 px-10 flex items-center justify-center gap-3 border border-[#A9844A] text-[#A9844A] text-[11px] tracking-[0.2em] uppercase hover:bg-[#A9844A] hover:text-white transition-all duration-500 w-full sm:w-auto">
              Private Concierge
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
