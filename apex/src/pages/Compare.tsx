import { Link } from "react-router-dom";
import { useEffect } from "react";
import { X } from "lucide-react";
import { products, formatIDR } from "../data/products";
import { useShop } from "../store/shop";

export default function Compare() {
  useEffect(() => {
    document.title = "Compare Specimens — Gemilang Rezeki Aquatic";
  }, []);
  return <ComparePage />;
}

const rows: { k: string; get: (p: (typeof products)[number]) => string }[] = [
  { k: "Category", get: (p) => p.category },
  { k: "Size", get: (p) => p.size },
  { k: "Origin", get: (p) => p.origin },
  { k: "Rarity", get: (p) => p.rarity },
  { k: "Bloodline", get: (p) => p.bloodline },
  { k: "Aggression", get: (p) => p.aggression },
  { k: "Care Difficulty", get: (p) => p.careDifficulty },
  { k: "Recommended Tank", get: (p) => p.recommendedTank },
  { k: "Feeding", get: (p) => p.feeding },
  { k: "Temperament", get: (p) => p.temperament },
  { k: "Certification", get: (p) => p.certificateType },
  { k: "Reserve", get: (p) => formatIDR(p.price) },
];

function ComparePage() {
  const { compare, removeCompare, addToCart } = useShop();
  const items = compare
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as typeof products;

  return (
    <main className="bg-black text-white min-h-screen pt-32 pb-32">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-6 mb-16">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-amber-300/40" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">Configurator · Compare</span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-light leading-[1.02] tracking-tight">
            Side-by-side <em className="text-amber-200/90 not-italic">specimen analysis</em>.
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="py-24 text-center border border-white/[0.05]">
            <p className="text-sm text-white/50 font-light max-w-md mx-auto leading-relaxed">
              Belum ada spesimen yang dipilih. Tambahkan hingga 3 spesimen dari Vault untuk dibandingkan.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 mt-6 text-[10px] tracking-[0.3em] uppercase text-amber-200 hover:text-amber-100"
            >
              Jelajahi Vault →
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <div className="grid gap-px bg-white/[0.05]" style={{ gridTemplateColumns: `220px repeat(${items.length}, minmax(240px,1fr))` }}>
              <div className="bg-black p-6" />
              {items.map((p) => (
                <div key={p.id} className="bg-black p-6 flex flex-col gap-4 relative">
                  <button
                    onClick={() => removeCompare(p.id)}
                    className="absolute top-3 right-3 text-white/40 hover:text-amber-200"
                  >
                    <X size={14} strokeWidth={1.2} />
                  </button>
                  <div className="relative aspect-[4/5] overflow-hidden border border-white/10">
                    <img src={p.imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                  <Link to={`/shop/${p.slug}`}>
                    <h3 className="font-display text-lg font-light leading-tight hover:text-amber-100 transition-colors">
                      {p.name}
                    </h3>
                  </Link>
                  <button
                    onClick={() => addToCart(p.id)}
                    className="mt-2 h-10 border border-amber-300/30 bg-amber-300/[0.04] text-[10px] tracking-[0.3em] uppercase text-amber-100 hover:bg-amber-300/[0.08] transition-colors"
                  >
                    Reserve
                  </button>
                </div>
              ))}
              {rows.map((r) => (
                <RowFrag key={r.k} label={r.k} values={items.map((p) => r.get(p))} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function RowFrag({ label, values }: { label: string; values: string[] }) {
  return (
    <>
      <div className="bg-black px-6 py-4 text-[10px] tracking-[0.3em] uppercase text-amber-200/70 flex items-center">
        {label}
      </div>
      {values.map((v, i) => (
        <div key={i} className="bg-black px-6 py-4 text-xs text-white/80 font-light leading-relaxed">
          {v}
        </div>
      ))}
    </>
  );
}
