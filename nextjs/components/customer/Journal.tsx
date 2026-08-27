"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

interface JournalArticle {
  slug: string;
  title: string;
  image: string | null;
  createdAt: string;
  author: string;
}

export function Journal({ articles }: { articles: JournalArticle[] }) {
  if (articles.length === 0) return null;

  return (
    <section id="blog" className="relative py-32 md:py-40 bg-background">
      <div className="max-w-375 mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="flex flex-col gap-6 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-primary/40" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">
                Aquatic Blog
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-light text-foreground leading-[1.1] tracking-tight">
              Field notes from the <em className="text-primary/90 not-italic">atelier</em>.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {articles.slice(0, 3).map((b, i) => (
            <motion.article
              key={b.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ...spring, delay: i * 0.1 }}
              className="group flex flex-col gap-6"
            >
              <Link href={`/article/${b.slug}`} className="relative aspect-4/3 overflow-hidden border border-border block">
                {b.image ? (
                  <img
                    src={b.image}
                    alt={b.title}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-1400 ease-out"
                    style={{ filter: "grayscale(60%) brightness(0.7)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.filter = "grayscale(0%) brightness(1)")}
                    onMouseLeave={(e) => (e.currentTarget.style.filter = "grayscale(60%) brightness(0.7)")}
                  />
                ) : (
                  <div className="absolute inset-0 bg-zinc-900" />
                )}
              </Link>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-[9px] tracking-[0.3em] uppercase text-primary/70">
                    Article
                  </span>
                  <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground/70">
                    {new Date(b.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                  </span>
                </div>
                <Link href={`/article/${b.slug}`}>
                  <h3 className="font-display text-2xl font-light text-foreground leading-snug group-hover:text-primary transition-colors duration-500">
                    {b.title}
                  </h3>
                </Link>
                <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground/70">— {b.author}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
