import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { GitCompareArrows, Plus, Search } from "lucide-react";
import { useCart } from "react-use-cart";
import { products, formatIDR, type Category, type Product } from "../data/products";
import { useShop } from "../store/shop";

export default function Shop() {
  useEffect(() => {
    document.title = "Vault — Gemilang Rezeki Aquatic";
  }, []);
  return <ShopPage />;
}

const cats: ("All" | Category)[] = ["All", "Arwana", "Discus", "Predator", "Ecosystem Setups"];
const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

function ShopPage() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [q, setQ] = useState("");
  const [range, setRange] = useState<[number, number]>([0, 400_000_000]);
  const { toggleCompare, compare } = useShop();
  const { addItem } = useCart();
  const navigate = useNavigate();

  const reserve = (p: Product) => {
    console.log("[Vault] Reserve clicked", p.id, p.name);
    addItem({
      id: p.id,
      name: p.name,
      price: p.price,
      imageUrl: p.imageUrl,
      rarity: p.rarity,
      origin: p.origin,
      vaultId: p.vaultId,
      certificateType: p.certificateType,
    } as any);
    navigate("/cart");
  };

  const list = useMemo(() => {
    const t = q.toLowerCase();
    return products.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (p.price < range[0] || p.price > range[1]) return false;
      if (t && ![p.name, p.rarity, p.origin, p.bloodline].join(" ").toLowerCase().includes(t)) return false;
      return true;
    });
  }, [cat, q, range]);

  return (
    <main className="bg-black text-white min-h-screen pt-32 pb-32">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-6 mb-16">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-amber-300/40" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">Collector Vault</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-light leading-[1.02] tracking-tight max-w-4xl">
            The complete <em className="text-amber-200/90 not-italic">specimen archive</em>.
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-12 pb-8 border-b border-white/[0.05]">
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 h-10 text-[10px] tracking-[0.3em] uppercase border transition-colors ${
                  cat === c
                    ? "border-amber-300/60 text-amber-100 bg-amber-300/[0.05]"
                    : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-3 border border-white/10 px-4 h-10 min-w-[260px]">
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
            value={range[1]}
            onChange={(e) => setRange([0, Number(e.target.value)])}
            className="accent-amber-200 w-64"
          />
          <span className="text-amber-100/80">{formatIDR(range[1])}</span>
          <span className="text-white/30">· {list.length} specimens</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {list.map((p, i) => {
            const inCompare = compare.includes(p.id);
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring, delay: Math.min(i, 8) * 0.04 }}
                className="group flex flex-col bg-zinc-950/40 border border-white/[0.05] hover:border-amber-300/20 transition-colors duration-700"
              >
                <Link to={`/shop/${p.slug}`} className="relative aspect-[4/5] overflow-hidden block">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-[1400ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 px-2.5 py-1 bg-black/40 backdrop-blur-xl border border-white/10">
                    <span className="text-[9px] tracking-[0.25em] uppercase text-amber-200/90">{p.rarity}</span>
                  </div>
                </Link>
                <div className="p-6 flex flex-col gap-4">
                  <span className="text-[9px] tracking-[0.3em] uppercase text-white/40">{p.category} · {p.origin}</span>
                  <Link to={`/shop/${p.slug}`}>
                    <h3 className="font-display text-xl font-light leading-tight hover:text-amber-100 transition-colors">{p.name}</h3>
                  </Link>
                  <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between">
                    <span className="text-sm text-amber-100/90 font-light">{formatIDR(p.price)}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleCompare(p.id)}
                        className={`w-8 h-8 flex items-center justify-center border transition-colors ${
                          inCompare
                            ? "border-amber-300/60 text-amber-200 bg-amber-300/[0.05]"
                            : "border-white/10 text-white/60 hover:border-amber-300/40 hover:text-amber-200"
                        }`}
                      >
                        <GitCompareArrows size={12} strokeWidth={1.2} />
                      </button>
                      <button
                        onClick={() => reserve(p)}
                        className="w-8 h-8 flex items-center justify-center border border-white/10 text-white/60 hover:border-amber-300/40 hover:text-amber-200 transition-colors"
                        title="Reserve Specimen"
                      >
                        <Plus size={13} strokeWidth={1.2} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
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
