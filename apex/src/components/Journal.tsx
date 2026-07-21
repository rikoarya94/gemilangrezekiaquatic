import { motion } from "framer-motion";
import { blogs } from "../data/products";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export function Journal() {
  return (
    <section id="blog" className="relative py-32 md:py-40 bg-neutral-950">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="flex flex-col gap-6 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-amber-300/40" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">
                Aquatic Blog
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-light text-white leading-[1.1] tracking-tight">
              Field notes from the <em className="text-amber-200/90 not-italic">atelier</em>.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {blogs.map((b, i) => (
            <motion.article
              key={b.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ...spring, delay: i * 0.1 }}
              className={`group flex flex-col gap-6 ${i === 3 ? "md:col-span-3" : ""}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden border border-white/[0.05]">
                <img
                  src={b.imageUrl}
                  alt={b.title}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-[1400ms] ease-out"
                  style={{ filter: "grayscale(60%) brightness(0.7)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.filter = "grayscale(0%) brightness(1)")}
                  onMouseLeave={(e) => (e.currentTarget.style.filter = "grayscale(60%) brightness(0.7)")}
                />
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-[9px] tracking-[0.3em] uppercase text-amber-200/70">
                    {b.category}
                  </span>
                  <span className="text-[9px] tracking-[0.3em] uppercase text-white/30">{b.date}</span>
                </div>
                <h3 className="font-display text-2xl font-light text-white leading-snug group-hover:text-amber-100 transition-colors duration-500">
                  {b.title}
                </h3>
                <p className="text-sm leading-[1.8] text-white/50 font-light">{b.excerpt}</p>
                <div className="text-[10px] tracking-[0.3em] uppercase text-white/40">— {b.author}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
