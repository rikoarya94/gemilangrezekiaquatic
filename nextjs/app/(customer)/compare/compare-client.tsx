"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X, ShoppingBag } from "lucide-react";
import { useCustomerStore } from "@/store/customer-store";
import { formatIDR } from "@/data/static-content";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

interface CompareDetail {
  id: string;
  name: string;
  code: string;
  imageUrl: string | null;
  price: number;
  size: number | null;
  gender: string | null;
  age: number | null;
  productName: string;
  origin: string | null;
  bloodline: string | null;
}

const rows: { k: string; get: (p: CompareDetail) => string }[] = [
  { k: "Category", get: (p) => p.productName },
  { k: "Origin", get: (p) => p.origin || "—" },
  { k: "Bloodline", get: (p) => p.bloodline || "—" },
  { k: "Size", get: (p) => p.size ? `${p.size} cm` : "—" },
  { k: "Gender", get: (p) => p.gender || "—" },
  { k: "Age", get: (p) => p.age ? `${p.age} months` : "—" },
  { k: "Reserve", get: (p) => formatIDR(p.price) },
];

export function CompareClient() {
  const { compare, removeCompare } = useCustomerStore();
  const [items, setItems] = useState<CompareDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { data: session } = useSession();
  const [reserving, setReserving] = useState<string | null>(null);

  useEffect(() => {
    if (compare.length === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setItems([]);
      setLoading(false);
      return;
    }
    
    setLoading(true);
    fetch(`/api/compare?ids=${compare.join(",")}`)
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
      })
      .finally(() => setLoading(false));
  }, [compare]);

  const handleReserve = async (fish: CompareDetail) => {
    if (!session?.user?.id) {
      router.push("/auth/login?callbackUrl=" + encodeURIComponent("/compare"));
      return;
    }
    
    setReserving(fish.id);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fishId: fish.id }),
      });
      if (res.ok) {
        router.push("/cart");
        router.refresh();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setReserving(null);
    }
  };

  return (
    <main className="bg-background text-foreground min-h-screen pt-12 pb-32">
      <div className="max-w-375 mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-6 mb-16">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-primary/40" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">Configurator · Compare</span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-light leading-[1.02] tracking-tight">
            Side-by-side <em className="text-primary/90 not-italic">specimen analysis</em>.
          </h1>
        </div>

        {loading ? (
          <div className="py-24 text-center border border-border">
            <p className="text-sm text-muted-foreground font-light max-w-md mx-auto animate-pulse">
              Memuat spesimen...
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="py-24 text-center border border-border">
            <p className="text-sm text-muted-foreground font-light max-w-md mx-auto leading-relaxed">
              Belum ada spesimen yang dipilih. Tambahkan hingga 3 spesimen dari Vault untuk dibandingkan.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 mt-6 text-[10px] tracking-[0.3em] uppercase text-primary hover:text-primary"
            >
              Jelajahi Vault →
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <div className="grid gap-px bg-white/5" style={{ gridTemplateColumns: `220px repeat(${items.length}, minmax(240px,1fr))` }}>
              <div className="bg-background p-6" />
              {items.map((p) => (
                <div key={p.id} className="bg-background p-6 flex flex-col gap-4 relative">
                  <button
                    onClick={() => removeCompare(p.id)}
                    className="absolute top-3 right-3 text-muted-foreground/70 hover:text-primary"
                  >
                    <X size={14} strokeWidth={1.2} />
                  </button>
                  <Link href={`/products/${p.code}`} className="relative aspect-4/5 overflow-hidden border border-border group">
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1400" />
                    ) : (
                      <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center font-display text-3xl text-foreground/20">
                        {p.code}
                      </div>
                    )}
                  </Link>
                  <Link href={`/products/${p.code}`}>
                    <h3 className="font-display text-lg font-light leading-tight hover:text-primary transition-colors">
                      {p.name}
                    </h3>
                  </Link>
                  <button
                    onClick={() => handleReserve(p)}
                    disabled={reserving === p.id}
                    className="mt-2 h-10 border border-primary/30 bg-primary/4 flex items-center justify-center gap-2 text-[10px] tracking-[0.3em] uppercase text-primary hover:bg-primary/8 transition-colors disabled:opacity-50"
                  >
                    <ShoppingBag size={12} />
                    {reserving === p.id ? "..." : "Reserve"}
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
      <div className="bg-background px-6 py-4 text-[10px] tracking-[0.3em] uppercase text-primary/70 flex items-center">
        {label}
      </div>
      {values.map((v, i) => (
        <div key={i} className="bg-background px-6 py-4 text-xs text-foreground/80 font-light leading-relaxed">
          {v}
        </div>
      ))}
    </>
  );
}
