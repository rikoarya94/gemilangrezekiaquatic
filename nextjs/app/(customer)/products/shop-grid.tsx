"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Link from "next/link";
import { formatIDR } from "@/data/static-content";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

interface FishItem {
  id: string;
  code: string;
  name: string | null;
  price: number;
  size: number | null;
  status: string;
  productName: string;
  productSlug: string;
  origin: string | null;
  imageUrl: string | null;
}

export function ShopGrid({ fishes, categories }: { fishes: FishItem[]; categories: string[] }) {
  const cats = ["All", ...categories];
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [maxPrice, setMaxPrice] = useState(400_000_000);

  const list = useMemo(() => {
    const t = q.toLowerCase();
    return fishes.filter((p) => {
      if (cat !== "All" && p.productName !== cat) return false;
      if (p.price > maxPrice) return false;
      if (t && ![p.name, p.code, p.productName, p.origin].filter(Boolean).join(" ").toLowerCase().includes(t)) return false;
      return true;
    });
  }, [cat, q, maxPrice, fishes]);

  return (
    <main className="bg-black text-white min-h-screen pt-12 pb-32">
      <div className="max-w-375 mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-6 mb-16">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-amber-300/40" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">Collector Vault</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-light leading-[1.02] tracking-tight max-w-4xl">
            The complete <em className="text-amber-200/90 not-italic">specimen archive</em>.
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-12 pb-8 border-b border-white/5">
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 h-10 text-[10px] tracking-[0.3em] uppercase border transition-colors ${
                  cat === c
                    ? "border-amber-300/60 text-amber-100 bg-amber-300/5"
                    : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-3 border border-white/10 px-4 h-10 min-w-65">
            <Search size={13} strokeWidth={1.2} className="text-white/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari spesimen…"
              className="flex-1 bg-transparent text-xs text-white placeholder-white/30 focus:outline-none"
            />
          </div>
        </div>

        <div className="mb-10 flex flex-wrap items-center gap-4 text-[10px] tracking-[0.3em] uppercase text-white/50">
          <span>Price up to</span>
          <input
            type="range"
            min={10_000_000}
            max={400_000_000}
            step={5_000_000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="accent-amber-200 w-64"
          />
          <span className="text-amber-100/80">{formatIDR(maxPrice)}</span>
          <span className="text-white/30">· {list.length} specimens</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {list.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: Math.min(i, 8) * 0.04 }}
              className="group flex flex-col bg-zinc-950/40 border border-white/5 hover:border-amber-300/20 transition-colors duration-700"
            >
              <Link href={`/products/${p.code}`} className="relative aspect-4/5 overflow-hidden block">
                {p.imageUrl ? (
                  <img
                    src={p.imageUrl}
                    alt={p.name || p.code}
                    className="absolute inset-0 w-full h-full object-contain scale-100 group-hover:scale-105 transition-transform duration-1400"
                  />
                ) : (
                  <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center text-white/20 font-display text-3xl">
                    {p.code}
                  </div>
                )}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 px-2.5 py-1 bg-black/40 backdrop-blur-xl border border-white/10">
                  <span className="text-[9px] tracking-[0.25em] uppercase text-amber-200/90">{p.code}</span>
                </div>
              </Link>
              <div className="p-6 flex flex-col gap-4">
                <span className="text-[9px] tracking-[0.3em] uppercase text-white/40">
                  {p.productName}{p.origin ? ` · ${p.origin}` : ""}
                </span>
                <Link href={`/products/${p.code}`}>
                  <h3 className="font-display text-xl font-light leading-tight hover:text-amber-100 transition-colors">
                    {p.name || p.productName}
                  </h3>
                </Link>
                {p.size && (
                  <span className="text-[10px] tracking-[0.2em] uppercase text-white/30">{p.size} cm</span>
                )}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-sm text-amber-100/90 font-light">{formatIDR(p.price)}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {list.length === 0 && (
          <div className="py-32 text-center">
            <p className="text-sm text-white/50 font-light">Tidak ada spesimen yang cocok dengan filter Anda.</p>
          </div>
        )}
      </div>
    </main>
  );
}
