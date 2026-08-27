"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowUpRight } from "lucide-react";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useCustomerStore } from "@/store/customer-store";
import { formatIDR } from "@/data/static-content";

const RECENT_KEY = "gra-recent-searches";

interface SearchResult {
  code: string;
  name: string | null;
  price: number;
  productName: string;
  imageUrl: string | null;
}

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useCustomerStore();
  const [q, setQ] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [, startTransition] = useTransition();

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      if (raw) // eslint-disable-next-line react-hooks/set-state-in-effect
        if (raw) setRecent(JSON.parse(raw));
    } catch { }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!searchOpen) setQ("");
  }, [searchOpen]);

  // Simple client-side search — in a real app this would call a server action
  useEffect(() => {
    if (!q.trim()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResults([]);
      return;
    }
    const timeout = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data.slice(0, 6));
        }
      } catch {
        // Silently fail — search is non-critical
      }
    }, 300);
    return () => clearTimeout(timeout);
  }, [q]);

  const commit = (term: string) => {
    if (!term.trim()) return;
    const next = [term, ...recent.filter((r) => r !== term)].slice(0, 5);
    setRecent(next);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch { }
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-90 bg-background/85 backdrop-blur-2xl flex items-start justify-center pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: "spring", mass: 1, stiffness: 50, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-background/90 border border-border backdrop-blur-3xl shadow-2xl"
          >
            <div className="flex items-center gap-4 px-6 h-16 border-b border-border">
              <Search size={16} strokeWidth={1.2} className="text-primary/80" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && commit(q)}
                placeholder="Cari spesimen, bloodline, sertifikat…"
                className="flex-1 bg-transparent text-sm text-foreground placeholder-muted-foreground focus:outline-none font-light tracking-wide"
              />
              <button onClick={() => setSearchOpen(false)} className="text-muted-foreground/70 hover:text-foreground">
                <X size={16} strokeWidth={1.2} />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto">
              {q.trim() === "" ? (
                <div className="p-6 flex flex-col gap-6">
                  <div>
                    <span className="text-[9px] tracking-[0.35em] uppercase text-primary/70">Recent</span>
                    {recent.length === 0 ? (
                      <p className="mt-3 text-sm text-muted-foreground/70 font-light">Belum ada pencarian.</p>
                    ) : (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {recent.map((r) => (
                          <li key={r}>
                            <button
                              onClick={() => setQ(r)}
                              className="px-3 py-1.5 border border-border text-xs text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
                            >
                              {r}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div>
                    <span className="text-[9px] tracking-[0.35em] uppercase text-primary/70">Explore</span>
                    <ul className="mt-3 grid grid-cols-2 gap-2">
                      {["Arwana", "Discus", "Predator", "Ecosystem"].map((c) => (
                        <li key={c}>
                          <button
                            onClick={() => setQ(c)}
                            className="w-full text-left px-3 py-2 border border-border text-xs text-muted-foreground hover:border-primary/30 hover:text-primary transition-colors"
                          >
                            {c}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-sm text-muted-foreground font-light">Tidak ada spesimen yang cocok.</p>
                  <p className="mt-2 text-[10px] tracking-[0.3em] uppercase text-muted-foreground/70">
                    Hubungi concierge untuk pencarian privat.
                  </p>
                </div>
              ) : (
                <ul>
                  {results.map((p) => (
                    <li key={p.code} className="border-b border-border last:border-0">
                      <Link
                        href={`/products/${p.code}`}
                        onClick={() => { commit(q); setSearchOpen(false); }}
                        className="flex items-center gap-4 px-6 py-4 hover:bg-muted/50 transition-colors group"
                      >
                        {p.imageUrl && (
                          <img src={p.imageUrl} alt="" className="w-14 h-14 object-cover border border-border" />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-foreground font-light truncate">{p.name || p.productName}</div>
                          <div className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground/70 mt-1">
                            {p.productName}
                          </div>
                        </div>
                        <div className="text-xs text-primary/80 font-light">{formatIDR(p.price)}</div>
                        <ArrowUpRight size={14} strokeWidth={1.2} className="text-muted-foreground/70 group-hover:text-primary group-hover:rotate-45 transition-all duration-500" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
