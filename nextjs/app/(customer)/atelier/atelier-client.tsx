"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Plus, Minus, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { ...spring, delay: i * 0.1 },
  }),
};

const services = [
  {
    title: "Private Collection Advisory",
    text: "Tailored guidance for building a world-class living portfolio of rare aquatic species.",
    img: "https://images.unsplash.com/photo-1518063853177-3e6e7d69512f?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Specimen Curation",
    text: "Exclusive sourcing of champion-grade Super Red Arowana, Discus, and exotic predators.",
    img: "https://images.unsplash.com/photo-1520637836862-4d197d17c55a?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "DNA & Bloodline Verification",
    text: "Rigorous genetic screening and authentication for absolute provenance.",
    img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Aquarium & Pond Planning",
    text: "Bespoke architectural integration of aquatic environments into luxury residences.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "International Shipping",
    text: "Climate-controlled, secure global transport with dedicated concierge escorts.",
    img: "https://images.unsplash.com/photo-1558235281-a96bcbf12eab?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Lifetime Aftercare",
    text: "Ongoing ecosystem maintenance, veterinary care, and nutritional programming.",
    img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&q=80&w=1200",
  },
];

const journey = [
  { step: "01", title: "Discover Your Vision", desc: "An initial private consultation to understand your aesthetic preferences and spatial requirements." },
  { step: "02", title: "Private Consultation", desc: "Our specialists propose a bespoke selection of rare specimens and habitat concepts." },
  { step: "03", title: "Curated Selection", desc: "You are presented with exclusive access to our reserve vault of champion-grade species." },
  { step: "04", title: "Presentation", desc: "A cinematic blueprint of how the ecosystem will integrate into your residence." },
  { step: "05", title: "Delivery & Installation", desc: "White-glove implementation by our master aquascapers and engineering team." },
  { step: "06", title: "Long-Term Care", desc: "Our lifetime concierge service ensures absolute vitality for your living masterpieces." },
];

const clients = [
  "Luxury Residences",
  "Private Collectors",
  "Boutique Hotels",
  "Luxury Villas",
  "Interior Designers",
  "Architects",
  "Corporate Spaces",
];

const testimonials = [
  {
    quote: "The level of curation is akin to acquiring fine art. Their Super Red Arowana selection is unparalleled globally.",
    author: "Private Collector, Singapore",
  },
  {
    quote: "They seamlessly integrated a breathtaking 4-meter Amazonian ecosystem into my penthouse. Absolute perfection.",
    author: "Architecture Firm, Dubai",
  },
  {
    quote: "From DNA verification to white-glove installation, the concierge service is flawless.",
    author: "Resort Developer, Bali",
  },
];

const faqs = [
  { q: "How do you source your premium specimens?", a: "We maintain exclusive partnerships with world-renowned, award-winning breeders across Asia and South America. Every specimen is hand-selected and undergoes rigorous quarantine and genetic verification." },
  { q: "Do you offer international shipping?", a: "Yes. We provide bespoke, climate-controlled transport globally, accompanied by an expert from our team to ensure zero stress for the specimen during transit." },
  { q: "What is included in the lifetime aftercare?", a: "Our aftercare includes scheduled ecosystem balancing, tailored nutritional plans, and 24/7 access to our aquatic veterinary network." },
  { q: "Can you collaborate with my architect?", a: "Absolutely. We routinely work alongside lead architects and interior designers from the conceptual blueprint phase to ensure flawless structural and aesthetic integration." },
];

function Accordion({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#D8D2C4] py-6">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className="font-display text-xl lg:text-2xl text-[#2A2825] group-hover:text-[#A9844A] transition-colors">{q}</span>
        <span className="text-[#A9844A] ml-4 shrink-0 transition-transform duration-500">
          {open ? <Minus size={20} strokeWidth={1} /> : <Plus size={20} strokeWidth={1} />}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pt-4 text-[#5A5753] font-light leading-relaxed max-w-3xl">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function AtelierClient() {
  return (
    <main className="bg-[#F8F6F2] text-[#2A2825] min-h-screen font-sans selection:bg-[#A9844A]/20">
      
      {/* 1. HERO */}
      <section className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-12 pt-32 pb-24 overflow-hidden">
        <div className="max-w-6xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
          <motion.span
            custom={0} initial="hidden" animate="visible" variants={fadeUp}
            className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-8 block font-semibold"
          >
            Gemilang Rezeki Aquatic
          </motion.span>
          <motion.h1
            custom={1} initial="hidden" animate="visible" variants={fadeUp}
            className="font-display text-5xl md:text-7xl lg:text-[7rem] leading-[1.05] tracking-tight text-[#1A1918] mb-10 max-w-5xl"
          >
            Private Aquatic <br/><i className="text-[#A9844A] font-light">Concierge</i>
          </motion.h1>
          <motion.p
            custom={2} initial="hidden" animate="visible" variants={fadeUp}
            className="text-[#5A5753] font-light text-base md:text-lg leading-relaxed max-w-2xl mb-14"
          >
            Every extraordinary collection begins with understanding your vision. Our specialists help collectors discover living masterpieces curated specifically for their lifestyle, residence, and aspirations.
          </motion.p>
          <motion.div
            custom={3} initial="hidden" animate="visible" variants={fadeUp}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <a href="#consultation" className="group h-14 px-8 flex items-center justify-center gap-3 bg-[#A9844A] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#8F6D3B] transition-colors duration-500 w-full sm:w-auto">
              Schedule a Private Consultation
            </a>
            <Link href="/products" className="group h-14 px-8 flex items-center justify-center gap-3 border border-[#D8D2C4] text-[#2A2825] text-[11px] tracking-[0.2em] uppercase hover:border-[#A9844A] transition-colors duration-500 w-full sm:w-auto">
              Explore Collection
            </Link>
          </motion.div>
        </div>
        
        {/* Subtle background decoration */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-30">
           <div className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-b from-[#A9844A]/10 to-transparent blur-3xl" />
           <div className="absolute bottom-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-t from-[#D8D2C4]/40 to-transparent blur-3xl" />
        </div>
      </section>

      {/* 2. CONCIERGE SERVICES */}
      <section className="py-32 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-6">Bespoke Services</h2>
            <div className="w-12 h-px bg-[#A9844A]" />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ ...spring, delay: i * 0.1 }}
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/5] overflow-hidden mb-8 bg-[#F8F6F2]">
                  <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-[2s] ease-out opacity-90 mix-blend-multiply grayscale-[20%]" />
                </div>
                <h3 className="font-display text-2xl text-[#1A1918] mb-4 group-hover:text-[#A9844A] transition-colors">{s.title}</h3>
                <p className="text-[#5A5753] font-light leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CONSULTATION JOURNEY */}
      <section className="py-32 px-6 md:px-12 relative">
        <div className="max-w-4xl mx-auto relative">
          <div className="text-center mb-24">
            <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-6">The Journey</h2>
            <div className="w-12 h-px bg-[#A9844A] mx-auto" />
          </div>

          <div className="relative">
            <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-px bg-[#D8D2C4] md:-translate-x-1/2" />
            
            {journey.map((j, i) => (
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
                  <span className="text-[10px] tracking-[0.2em] text-[#A9844A] mb-3 block font-semibold">STEP {j.step}</span>
                  <h3 className="font-display text-3xl text-[#1A1918] mb-4">{j.title}</h3>
                  <p className="text-[#5A5753] font-light leading-relaxed">{j.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHO WE SERVE & 6. TESTIMONIALS (Combined Layout) */}
      <section className="py-32 px-6 md:px-12 bg-[#1A1918] text-[#F8F6F2]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
          
          <div>
            <h2 className="font-display text-4xl md:text-5xl mb-12 text-white">Who We Serve</h2>
            <ul className="flex flex-col gap-6">
              {clients.map((c, i) => (
                <li key={i} className="flex items-center gap-4 text-lg font-light text-[#D8D2C4] border-b border-white/10 pb-6">
                  <CheckCircle2 size={16} className="text-[#A9844A]" strokeWidth={1.5} />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-12">
            <h2 className="font-display text-4xl md:text-5xl mb-2 text-white">Client Voices</h2>
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ ...spring, delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 p-10 backdrop-blur-sm"
              >
                <p className="font-display text-2xl leading-relaxed text-white mb-6">&quot;{t.quote}&quot;</p>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#A9844A]">{t.author}</span>
              </motion.div>
            ))}
          </div>
          
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-32 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-5xl text-[#1A1918] mb-6">Frequently Asked Questions</h2>
            <div className="w-12 h-px bg-[#A9844A] mx-auto" />
          </div>
          
          <div className="flex flex-col border-t border-[#D8D2C4]">
            {faqs.map((f, i) => (
              <Accordion key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONSULTATION FORM */}
      <section id="consultation" className="py-32 px-6 md:px-12 bg-[#F8F6F2]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#A9844A] mb-4 block font-semibold">The Atelier</span>
            <h2 className="font-display text-4xl md:text-6xl text-[#1A1918] mb-6">Request Consultation</h2>
            <p className="text-[#5A5753] font-light">Please provide your details below. Our senior concierge will contact you within 24 hours.</p>
          </div>

          <form className="flex flex-col gap-8 bg-white p-10 md:p-16 shadow-2xl shadow-black/5 border border-[#D8D2C4]/50">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-3">
                <label className="text-[10px] tracking-[0.15em] uppercase text-[#1A1918]">Name</label>
                <input type="text" className="w-full border-b border-[#D8D2C4] bg-transparent pb-3 text-[#2A2825] focus:border-[#A9844A] outline-none transition-colors" />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] tracking-[0.15em] uppercase text-[#1A1918]">Email Address</label>
                <input type="email" className="w-full border-b border-[#D8D2C4] bg-transparent pb-3 text-[#2A2825] focus:border-[#A9844A] outline-none transition-colors" />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] tracking-[0.15em] uppercase text-[#1A1918]">WhatsApp / Phone</label>
                <input type="tel" className="w-full border-b border-[#D8D2C4] bg-transparent pb-3 text-[#2A2825] focus:border-[#A9844A] outline-none transition-colors" />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] tracking-[0.15em] uppercase text-[#1A1918]">Country</label>
                <input type="text" className="w-full border-b border-[#D8D2C4] bg-transparent pb-3 text-[#2A2825] focus:border-[#A9844A] outline-none transition-colors" />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] tracking-[0.15em] uppercase text-[#1A1918]">Collection Interest</label>
                <select className="w-full border-b border-[#D8D2C4] bg-transparent pb-3 text-[#2A2825] focus:border-[#A9844A] outline-none transition-colors appearance-none rounded-none cursor-pointer">
                  <option value="">Select an option</option>
                  <option value="super-red">Super Red Arowana</option>
                  <option value="discus">Show-Grade Discus</option>
                  <option value="predators">Exotic Predators</option>
                  <option value="nishikigoi">Nishikigoi</option>
                  <option value="other">Other / Mixed</option>
                </select>
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] tracking-[0.15em] uppercase text-[#1A1918]">Budget Range</label>
                <select className="w-full border-b border-[#D8D2C4] bg-transparent pb-3 text-[#2A2825] focus:border-[#A9844A] outline-none transition-colors appearance-none rounded-none cursor-pointer">
                  <option value="">Select range</option>
                  <option value="tier1">$10,000 - $50,000</option>
                  <option value="tier2">$50,000 - $150,000</option>
                  <option value="tier3">$150,000+</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-[10px] tracking-[0.15em] uppercase text-[#1A1918]">Message / Purpose</label>
              <textarea rows={4} className="w-full border-b border-[#D8D2C4] bg-transparent pb-3 text-[#2A2825] focus:border-[#A9844A] outline-none transition-colors resize-none" placeholder="Tell us about your space and vision..."></textarea>
            </div>

            <button type="button" className="mt-8 h-16 w-full flex items-center justify-center bg-[#A9844A] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#8F6D3B] transition-colors duration-500">
              Request Private Consultation
            </button>
          </form>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="py-40 px-6 md:px-12 bg-white text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <div className="w-12 h-px bg-[#A9844A] mb-12" />
          <h2 className="font-display text-5xl md:text-7xl text-[#1A1918] mb-10 leading-[1.1]">Begin Your Collection Journey</h2>
          <a href="#consultation" className="group h-14 px-10 flex items-center justify-center gap-3 border border-[#A9844A] text-[#A9844A] text-[11px] tracking-[0.2em] uppercase hover:bg-[#A9844A] hover:text-white transition-all duration-500">
            Schedule Consultation <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>

    </main>
  );
}
