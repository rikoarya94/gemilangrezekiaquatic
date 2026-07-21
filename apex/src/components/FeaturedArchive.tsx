import { motion } from "framer-motion";
import { ArrowUpRight, GitCompareArrows, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "react-use-cart";
import { products, formatIDR, type Product } from "../data/products";
import { useShop } from "../store/shop";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export function FeaturedArchive() {
  const featured = products.filter((p) => p.isFeatured);
  const { toggleCompare, compare } = useShop();
  const { addItem } = useCart();
  const navigate = useNavigate();

  const reserve = (p: Product) => {
    console.log("[FeaturedArchive] Reserve clicked", p.id, p.name);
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

  return (
    <section id="vault" className="relative py-32 md:py-40 bg-black">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
          <div className="flex flex-col gap-6 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-amber-300/40" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">
                Featured Archive · Vault 01
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-light text-white leading-[1.05] tracking-tight">
              The current exhibition of <em className="text-amber-200/90 not-italic">living masterpieces</em>.
            </h2>
          </div>
          <Link
            to="/shop"
            className="group flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-white/70 hover:text-amber-200 transition-colors duration-500"
          >
            View Full Vault
            <ArrowUpRight size={14} strokeWidth={1.2} className="group-hover:rotate-45 transition-transform duration-500" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((p, i) => {
            const inCompare = compare.includes(p.id);
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ ...spring, delay: i * 0.08 }}
                className="group flex flex-col bg-zinc-950/40 border border-white/[0.05] hover:border-amber-300/20 transition-colors duration-700"
              >
                <Link to={`/shop/${p.slug}`} className="relative aspect-[4/5] overflow-hidden block">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 px-2.5 py-1 bg-black/40 backdrop-blur-xl border border-white/10">
                    <span className="text-[9px] tracking-[0.25em] uppercase text-amber-200/90">
                      {p.rarity}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="text-[9px] tracking-[0.25em] uppercase text-white/60">{p.vaultId}</span>
                    <span className="text-[9px] tracking-[0.25em] uppercase text-white/60">{p.size}</span>
                  </div>
                </Link>

                <div className="p-6 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] tracking-[0.3em] uppercase text-white/40">{p.category}</span>
                    <span className="text-[9px] tracking-[0.25em] uppercase text-amber-200/70">
                      {p.certificateType.split(" ")[0]}
                    </span>
                  </div>
                  <Link to={`/shop/${p.slug}`}>
                    <h3 className="font-display text-xl font-light text-white leading-tight hover:text-amber-100 transition-colors">
                      {p.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-white/45 leading-relaxed line-clamp-2 font-light">
                    {p.description}
                  </p>
                  <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[8px] tracking-[0.3em] uppercase text-white/30">Reserve</span>
                      <span className="text-sm text-amber-100/90 font-light">{formatIDR(p.price)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleCompare(p.id)}
                        title="Compare"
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
      </div>
    </section>
  );
}
