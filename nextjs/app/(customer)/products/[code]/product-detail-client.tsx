"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowLeft, GitCompareArrows, ShieldCheck, Sparkles, Eye, BookmarkPlus, Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCustomerStore } from "@/store/customer-store";
import { formatIDR } from "@/data/static-content";
import { BloodlineCard } from "@/components/products/BloodlineCard";
import { BreederProfileCard } from "@/components/products/BreederProfileCard";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

interface FishDetail {
  id: string;
  code: string;
  name: string;
  price: number;
  stock: number;
  description: string | null;
  productName: string;
  productCategory: string;
  bloodline: string | null;
  bloodlineObj?: any;
  breederObj?: any;
  gender: string | null;
  size: number | null;
  age: number | null;
  origin: string | null;
  images: string[];
  certificates?: any[];
}

export function ProductDetailClient({ fish, userId }: { fish: FishDetail; userId?: string }) {
  const { toggleCompare, compare, toggleWishlist, wishlist, setCompareDrawerOpen } = useCustomerStore();
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);

  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  const inCompare = mounted ? compare.includes(fish.id) : false;
  const inWishlist = mounted ? wishlist.includes(fish.id) : false;

  const handleReserve = async () => {
    if (!userId) {
      router.push("/login?callbackUrl=" + encodeURIComponent(`/products/${fish.code}`));
      return;
    }

    setAddingToCart(true);
    try {
      // Import secara dinamis agar tidak error server action, atau kita import di atas.
      // Kita panggil server action addToCart.
      const { addToCart } = await import("@/app/actions/cart");
      const res = await addToCart(userId, fish.id);

      if (res.success) {
        router.push("/cart");
        router.refresh(); // Refresh to update cart count in header
      } else {
        console.error(res.error);
        alert(res.error || "Failed to add to cart");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAddingToCart(false);
    }
  };

  const specs = [
    { k: "Code", v: fish.code },
    { k: "Stock", v: `${fish.stock} Available` },
    { k: "Bloodline", v: fish.bloodline || "—" },
    { k: "Origin", v: fish.origin || "—" },
    { k: "Size", v: fish.size ? `${fish.size} cm` : "—" },
    { k: "Gender", v: fish.gender || "—" },
    { k: "Age", v: fish.age ? `${fish.age} months` : "—" },
    { k: "Category", v: fish.productCategory },
  ];

  return (
    <main className="bg-background text-foreground min-h-screen pt-28 pb-32">
      <div className="max-w-375 mx-auto px-6 md:px-12">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-primary transition-colors mb-12"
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
              className="relative aspect-5/6 overflow-hidden border border-border"
            >
              {fish.images[active] ? (
                <img src={fish.images[active]} alt={fish.name} className="absolute inset-0 w-full h-full object-contain" />
              ) : (
                <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center font-display text-4xl text-foreground/20">
                  {fish.code}
                </div>
              )}
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-5 left-5 px-3 py-1.5 bg-background/50 backdrop-blur-xl border border-border">
                <span className="text-[9px] tracking-[0.3em] uppercase text-primary/90">{fish.productCategory}</span>
              </div>
              <div className="absolute bottom-5 left-5 text-[9px] tracking-[0.3em] uppercase text-muted-foreground">
                {fish.code}
              </div>
            </motion.div>
            <div className="grid grid-cols-3 gap-3">
              {fish.images.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`relative aspect-square overflow-hidden border transition-colors ${active === i ? "border-primary/60" : "border-border hover:border-border"
                    }`}
                >
                  <img src={g} alt="" className="absolute inset-0 w-full h-full object-contain" />
                </button>
              ))}
            </div>

            {fish.certificates && fish.certificates.length > 0 && (
              <div className="mt-8 flex flex-col gap-4">
                <h3 className="text-[10px] tracking-[0.3em] uppercase text-primary/80 border-b border-border pb-3">
                  Certificates of Authenticity
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {fish.certificates.map((cert: any) => (
                    <div key={cert.id} className="p-4 border border-border bg-background flex flex-col gap-3">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-foreground/90 tracking-wide uppercase">
                            {cert.certificateNumber || "Official Certificate"}
                          </span>
                          <span className="text-[10px] text-muted-foreground uppercase tracking-[0.2em]">
                            {cert.issuer || "Verified Issuer"}
                          </span>
                        </div>
                        {cert.fileUrl && (
                          <a href={cert.fileUrl} target="_blank" rel="noreferrer" className="shrink-0 text-[9px] uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors border border-primary px-3 py-1.5 flex items-center gap-1.5">
                            <Eye size={10} /> View
                          </a>
                        )}
                      </div>
                      {cert.issueDate && (
                        <div className="pt-2 border-t border-border/50">
                          <span className="text-[9px] text-muted-foreground uppercase tracking-[0.1em]">
                            Issued: {new Date(cert.issueDate).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">
                {fish.productName}
              </span>
              <h1 className="font-display text-4xl md:text-5xl font-light leading-[1.05] tracking-tight">
                {fish.name}
              </h1>
              <p className="text-sm leading-[1.95] text-foreground/55 font-light">{fish.description}</p>
            </div>

            <div className="pt-6 border-t border-border flex items-baseline justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground/70">Reserve</span>
                <span className="font-display text-3xl text-primary/95 font-light">{formatIDR(fish.price)}</span>
              </div>
              {fish.size && <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground/70">{fish.size} CM</span>}
            </div>

            <div className="flex flex-col gap-3">
              {/* Primary — Reserve Specimen (add to cart) */}
              <button
                onClick={handleReserve}
                disabled={addingToCart}
                className="group relative overflow-hidden h-14 bg-primary text-[11px] tracking-[0.3em] uppercase text-primary-foreground hover:bg-primary-hover transition-colors duration-500 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag size={14} strokeWidth={1.2} />
                {addingToCart ? "Reserving..." : "Reserve Specimen"}
              </button>

              {/* Secondary — Request Private Viewing */}
              <a
                href={`https://wa.me/6281234567890?text=${encodeURIComponent(`I would like to request a private viewing for specimen ${fish.code} (${fish.name}).`)}`}
                target="_blank"
                rel="noreferrer"
                className="group h-12 bg-background border border-foreground/20 text-[10px] tracking-[0.3em] uppercase text-foreground hover:border-foreground/40 hover:bg-foreground/5 transition-colors duration-500 flex items-center justify-center gap-2"
              >
                <Eye size={12} strokeWidth={1.2} /> Request Private Viewing
              </a>

              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={() => {
                    if (!compare.includes(fish.id) && compare.length < 3) {
                      toggleCompare(fish.id);
                    }
                    setCompareDrawerOpen(true);
                  }}
                  className={`h-12 border text-[10px] tracking-[0.3em] uppercase transition-colors flex items-center justify-center gap-2 ${inCompare
                      ? "border-primary/60 text-primary bg-primary/5"
                      : "border-border text-muted-foreground hover:border-primary/40 hover:text-primary"
                    }`}
                >
                  <GitCompareArrows size={12} strokeWidth={1.2} />
                  {inCompare ? "In Compare" : "Add to Compare"}
                </button>
              </div>


            </div>

            <div className="pt-6 border-t border-border grid grid-cols-2 gap-x-8 gap-y-4">
              {specs.map((s) => (
                <div key={s.k} className="flex flex-col gap-1">
                  <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground/70">{s.k}</span>
                  <span className="text-xs text-foreground/85 font-light">{s.v}</span>
                </div>
              ))}
            </div>

            <BloodlineCard data={fish.bloodlineObj} />

            <BreederProfileCard data={fish.breederObj} />

            <div className="mt-4 p-5 border border-primary/15 bg-primary/2 flex gap-4">
              <ShieldCheck size={20} strokeWidth={1.2} className="text-primary shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <span className="text-[10px] tracking-[0.3em] uppercase text-primary/80">Provenance Promise</span>
                <p className="text-xs text-foreground/55 leading-relaxed font-light">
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
