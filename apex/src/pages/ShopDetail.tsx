import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowLeft, GitCompareArrows, ShieldCheck, Sparkles, Eye, BookmarkPlus, Heart, ShoppingBag } from "lucide-react";
import { useCart } from "react-use-cart";
import { products, formatIDR } from "../data/products";
import { useShop } from "../store/shop";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export default function ShopDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((p) => p.slug === slug);

  useEffect(() => {
    if (product) document.title = `${product.name} — Gemilang Rezeki Aquatic`;
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white/60">
        Specimen tidak ditemukan.
      </div>
    );
  }

  return <ProductPage product={product} />;
}

function ProductPage({ product }: { product: (typeof products)[number] }) {
  const { toggleCompare, compare, toggleWishlist, wishlist } = useShop();
  const { addItem, inCart } = useCart();
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const inCompare = compare.includes(product.id);
  const inWishlist = wishlist.includes(product.id);
  const alreadyInCart = inCart(product.id);

  const handleReserve = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.gallery?.[0],
      rarity: product.rarity,
      origin: product.origin,
      vaultId: product.vaultId,
      certificateType: product.certificateType,
    } as any);
    navigate("/cart");
  };

  const specs = [
    { k: "Vault ID", v: product.vaultId },
    { k: "Rarity", v: product.rarity },
    { k: "Bloodline", v: product.bloodline },
    { k: "Origin", v: product.origin },
    { k: "Size", v: product.size },
    { k: "Aggression", v: product.aggression },
    { k: "Care Level", v: product.careDifficulty },
    { k: "Tank", v: product.recommendedTank },
    { k: "Feeding", v: product.feeding },
    { k: "Certification", v: product.certificateType },
  ];

  return (
    <main className="bg-black text-white min-h-screen pt-28 pb-32">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-white/50 hover:text-amber-200 transition-colors mb-12"
        >
          <ArrowLeft size={12} strokeWidth={1.2} /> Vault
        </Link>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={spring}
              className="relative aspect-[5/6] overflow-hidden border border-white/10"
            >
              <img src={product.gallery[active]} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-5 left-5 px-3 py-1.5 bg-black/50 backdrop-blur-xl border border-white/10">
                <span className="text-[9px] tracking-[0.3em] uppercase text-amber-200/90">{product.rarity}</span>
              </div>
              <div className="absolute bottom-5 left-5 text-[9px] tracking-[0.3em] uppercase text-white/60">
                {product.vaultId}
              </div>
            </motion.div>
            <div className="grid grid-cols-3 gap-3">
              {product.gallery.map((g: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`relative aspect-square overflow-hidden border transition-colors ${
                    active === i ? "border-amber-300/60" : "border-white/10 hover:border-white/30"
                  }`}
                >
                  <img src={g} alt="" className="absolute inset-0 w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">
                {product.category} · {product.certificateType}
              </span>
              <h1 className="font-display text-4xl md:text-5xl font-light leading-[1.05] tracking-tight">
                {product.name}
              </h1>
              <p className="text-sm leading-[1.95] text-white/55 font-light">{product.description}</p>
            </div>

            <div className="pt-6 border-t border-white/[0.06] flex items-baseline justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-[9px] tracking-[0.3em] uppercase text-white/40">Reserve</span>
                <span className="font-display text-3xl text-amber-100/95 font-light">{formatIDR(product.price)}</span>
              </div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-white/40">{product.size}</span>
            </div>

            <div className="flex flex-col gap-3">
              {/* Primary — Reserve Specimen (add to cart) */}
              <button
                onClick={handleReserve}
                className="group relative overflow-hidden h-14 border border-amber-300/40 bg-amber-300/[0.04] text-[11px] tracking-[0.3em] uppercase text-amber-100 hover:bg-amber-300/[0.08] transition-all duration-500 flex items-center justify-center gap-3"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-amber-300/15 to-transparent group-hover:translate-x-full transition-transform duration-1000" />
                <ShoppingBag size={14} strokeWidth={1.2} />
                {alreadyInCart ? "View in Vault" : "Reserve Specimen"}
              </button>

              {/* Secondary — Request Private Viewing */}
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noreferrer"
                className="group h-12 border border-white/10 text-[10px] tracking-[0.3em] uppercase text-white/75 hover:border-amber-300/40 hover:text-amber-100 hover:bg-amber-300/[0.03] transition-all duration-500 flex items-center justify-center gap-2"
              >
                <Eye size={12} strokeWidth={1.2} /> Request Private Viewing
              </a>

              {/* Secondary — Reserve Inquiry */}
              <a
                href="https://wa.me/6281234567890?text=Reserve%20Inquiry"
                target="_blank"
                rel="noreferrer"
                className="group h-12 border border-white/10 text-[10px] tracking-[0.3em] uppercase text-white/75 hover:border-amber-300/40 hover:text-amber-100 hover:bg-amber-300/[0.03] transition-all duration-500 flex items-center justify-center gap-2"
              >
                <BookmarkPlus size={12} strokeWidth={1.2} /> Reserve Inquiry
              </a>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`h-12 border text-[10px] tracking-[0.3em] uppercase transition-colors flex items-center justify-center gap-2 ${
                    inWishlist
                      ? "border-amber-300/60 text-amber-200 bg-amber-300/[0.05]"
                      : "border-white/10 text-white/70 hover:border-amber-300/40 hover:text-amber-200"
                  }`}
                >
                  <Heart size={12} strokeWidth={1.2} />
                  {inWishlist ? "Wishlisted" : "Add to Wishlist"}
                </button>
                <button
                  onClick={() => toggleCompare(product.id)}
                  className={`h-12 border text-[10px] tracking-[0.3em] uppercase transition-colors flex items-center justify-center gap-2 ${
                    inCompare
                      ? "border-amber-300/60 text-amber-200 bg-amber-300/[0.05]"
                      : "border-white/10 text-white/70 hover:border-amber-300/40 hover:text-amber-200"
                  }`}
                >
                  <GitCompareArrows size={12} strokeWidth={1.2} />
                  {inCompare ? "In Compare" : "Add to Compare"}
                </button>
              </div>

              <a
                href="https://wa.me/6281234567890?text=Concierge%20Consultation"
                target="_blank"
                rel="noreferrer"
                className="h-11 border border-white/[0.06] text-[9px] tracking-[0.35em] uppercase text-white/55 hover:border-amber-300/30 hover:text-amber-200/90 transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles size={11} strokeWidth={1.2} /> Consult Concierge
              </a>
            </div>

            <div className="pt-6 border-t border-white/[0.06] grid grid-cols-2 gap-x-8 gap-y-4">
              {specs.map((s) => (
                <div key={s.k} className="flex flex-col gap-1">
                  <span className="text-[9px] tracking-[0.3em] uppercase text-white/40">{s.k}</span>
                  <span className="text-xs text-white/85 font-light">{s.v}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 p-5 border border-amber-300/15 bg-amber-300/[0.02] flex gap-4">
              <ShieldCheck size={20} strokeWidth={1.2} className="text-amber-200 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <span className="text-[10px] tracking-[0.3em] uppercase text-amber-200/80">Provenance Promise</span>
                <p className="text-xs text-white/55 leading-relaxed font-light">
                  Setiap spesimen melewati six-week quarantine matrix, DNA verification, dan secure climate transport
                  dengan concierge escort.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
