"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { formatIDR } from "@/data/static-content";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

interface FeaturedFish {
  code: string;
  name: string | null;
  price: number;
  size: number | null;
  productName: string;
  imageUrl: string | null;
  description: string | null;
}

export function FeaturedArchive({ items }: { items: FeaturedFish[] }) {
  return (
    <section id="vault" className="relative py-32 md:py-40 bg-background">
      <div className="max-w-375 mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
          <div className="flex flex-col gap-6 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-primary/40" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">
                Featured Archive · Vault 01
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-light text-foreground leading-[1.05] tracking-tight">
              The current exhibition of <em className="text-primary/90 not-italic">living masterpieces</em>.
            </h2>
          </div>
          <Link
            href="/products"
            className="group flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-muted-foreground hover:text-primary transition-colors duration-500"
          >
            View Full Vault
            <ArrowUpRight size={14} strokeWidth={1.2} className="group-hover:rotate-45 transition-transform duration-500" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((p, i) => (
            <motion.article
              key={p.code}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ...spring, delay: i * 0.08 }}
              className="group flex flex-col bg-background/40 border border-border hover:border-primary/20 transition-colors duration-700"
            >
              <Link href={`/products/${p.code}`} className="relative aspect-4/5 overflow-hidden block">
                {p.imageUrl ? (
                  <img
                    src={p.imageUrl}
                    alt={p.name || p.productName}
                    className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-1400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                ) : (
                  <div className="absolute inset-0 bg-zinc-900" />
                )}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <span className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground">{p.code}</span>
                  {p.size && <span className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground">{p.size} cm</span>}
                </div>
              </Link>

              <div className="p-6 flex flex-col gap-4">
                <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground/70">{p.productName}</span>
                <Link href={`/products/${p.code}`}>
                  <h3 className="font-display text-xl font-light text-foreground leading-tight hover:text-primary transition-colors">
                    {p.name || p.productName}
                  </h3>
                </Link>
                {p.description && (
                  <p className="text-xs text-foreground/45 leading-relaxed line-clamp-2 font-light">{p.description}</p>
                )}
                <div className="pt-4 border-t border-border flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[8px] tracking-[0.3em] uppercase text-muted-foreground/70">Reserve</span>
                    <span className="text-sm text-primary/90 font-light">{formatIDR(p.price)}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
