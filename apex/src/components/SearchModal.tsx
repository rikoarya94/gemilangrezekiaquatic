import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../store/shop";
import { products, formatIDR } from "../data/products";

const RECENT_KEY = "gra-recent-searches";

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useShop();
  const [q, setQ] = useState("");
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      if (raw) setRecent(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    if (!searchOpen) setQ("");
  }, [searchOpen]);

  const results = useMemo(() => {
    if (!q.trim()) return [];
    const t = q.toLowerCase();
    return products
      .filter((p) =>
        [p.name, p.category, p.rarity, p.certificateType, p.origin, p.bloodline]
          .join(" ")
          .toLowerCase()
          .includes(t)
      )
      .slice(0, 6);
  }, [q]);

  const commit = (term: string) => {
    if (!term.trim()) return;
    const next = [term, ...recent.filter((r) => r !== term)].slice(0, 5);
    setRecent(next);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch {}
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-2xl flex items-start justify-center pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: "spring", mass: 1, stiffness: 50, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-zinc-950/90 border border-white/10 backdrop-blur-3xl shadow-2xl"
          >
            <div className="flex items-center gap-4 px-6 h-16 border-b border-white/[0.06]">
              <Search size={16} strokeWidth={1.2} className="text-amber-200/80" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && commit(q)}
                placeholder="Cari spesimen, bloodline, sertifikat…"
                className="flex-1 bg-transparent text-sm text-white placeholder-white/30 focus:outline-none font-light tracking-wide"
              />
              <button onClick={() => setSearchOpen(false)} className="text-white/40 hover:text-white">
                <X size={16} strokeWidth={1.2} />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto">
              {q.trim() === "" ? (
                <div className="p-6 flex flex-col gap-6">
                  <div>
                    <span className="text-[9px] tracking-[0.35em] uppercase text-amber-200/70">Recent</span>
                    {recent.length === 0 ? (
                      <p className="mt-3 text-sm text-white/40 font-light">Belum ada pencarian.</p>
                    ) : (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {recent.map((r) => (
                          <li key={r}>
                            <button
                              onClick={() => setQ(r)}
                              className="px-3 py-1.5 border border-white/10 text-xs text-white/70 hover:border-amber-300/40 hover:text-amber-200 transition-colors"
                            >
                              {r}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div>
                    <span className="text-[9px] tracking-[0.35em] uppercase text-amber-200/70">Explore</span>
                    <ul className="mt-3 grid grid-cols-2 gap-2">
                      {["Arwana", "Discus", "Predator", "Ecosystem Setups"].map((c) => (
                        <li key={c}>
                          <button
                            onClick={() => setQ(c)}
                            className="w-full text-left px-3 py-2 border border-white/[0.06] text-xs text-white/70 hover:border-amber-300/30 hover:text-amber-200 transition-colors"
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
                  <p className="text-sm text-white/50 font-light">Tidak ada spesimen yang cocok.</p>
                  <p className="mt-2 text-[10px] tracking-[0.3em] uppercase text-white/30">
                    Hubungi concierge untuk pencarian privat.
                  </p>
                </div>
              ) : (
                <ul>
                  {results.map((p) => (
                    <li key={p.id} className="border-b border-white/[0.04] last:border-0">
                      <Link
                        to={`/shop/${p.slug}`}
                        onClick={() => { commit(q); setSearchOpen(false); }}
                        className="flex items-center gap-4 px-6 py-4 hover:bg-white/[0.03] transition-colors group"
                      >
                        <img src={p.imageUrl} alt="" className="w-14 h-14 object-cover border border-white/10" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-white font-light truncate">{p.name}</div>
                          <div className="text-[10px] tracking-[0.25em] uppercase text-white/40 mt-1">
                            {p.category} · {p.rarity}
                          </div>
                        </div>
                        <div className="text-xs text-amber-100/80 font-light">{formatIDR(p.price)}</div>
                        <ArrowUpRight size={14} strokeWidth={1.2} className="text-white/30 group-hover:text-amber-200 group-hover:rotate-45 transition-all duration-500" />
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
