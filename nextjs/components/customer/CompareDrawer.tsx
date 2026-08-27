"use client";

import { useEffect, useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Search, Check } from "lucide-react";
import Link from "next/link";
import { useCustomerStore } from "@/store/customer-store";
import { getAllFishesForCompare } from "@/app/actions/compare";
import { formatIDR } from "@/data/static-content";
import { useRouter } from "next/navigation";

// The shape of the data returned by getAllFishesForCompare
type FishItem = Awaited<ReturnType<typeof getAllFishesForCompare>>[0];

const filters = ["All", "Koi", "Arowana", "Discus", "Betta", "Flowerhorn", "Ranchu", "Marine"];

export function CompareDrawer() {
  const { compareDrawerOpen, setCompareDrawerOpen, compare, toggleCompare } = useCustomerStore();
  const router = useRouter();

  const [fishes, setFishes] = useState<FishItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  // Fetch fishes only when drawer is opened for the first time
  useEffect(() => {
    if (compareDrawerOpen && fishes.length === 0) {
      setLoading(true);
      getAllFishesForCompare()
        .then((data) => {
          setFishes(data);
          const validIds = data.map((f) => f.id);
          const currentCompare = useCustomerStore.getState().compare;
          const newCompare = currentCompare.filter((id) => validIds.includes(id));
          if (newCompare.length !== currentCompare.length) {
            useCustomerStore.getState().setCompare(newCompare);
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [compareDrawerOpen, fishes.length]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (compareDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [compareDrawerOpen]);

  const filteredFishes = useMemo(() => {
    let result = fishes;

    if (activeFilter !== "All") {
      result = result.filter((f) => f.species.toLowerCase().includes(activeFilter.toLowerCase()));
    }

    if (q) {
      const t = q.toLowerCase();
      result = result.filter(
        (f) =>
          f.code.toLowerCase().includes(t) ||
          f.name.toLowerCase().includes(t) ||
          f.species.toLowerCase().includes(t) ||
          (f.breeder && f.breeder.toLowerCase().includes(t)) ||
          (f.bloodline && f.bloodline.toLowerCase().includes(t))
      );
    }

    return result;
  }, [fishes, activeFilter, q]);

  const handleCardClick = (id: string) => {
    if (!compare.includes(id) && compare.length >= 3) {
      return; // Max reached
    }
    toggleCompare(id);
  };

  const renderStatusBadge = (status: string) => {
    let color = "text-muted-foreground border-border";
    if (status === "AVAILABLE") color = "text-primary/90 border-primary/40 bg-primary/5";
    if (status === "RESERVED") color = "text-amber-500 border-amber-500/40 bg-amber-500/5";
    if (status === "SOLD") color = "text-red-500 border-red-500/40 bg-red-500/5";

    return (
      <span className={`px-2 py-0.5 text-[8px] tracking-[0.2em] uppercase border ${color}`}>
        {status}
      </span>
    );
  };

  return (
    <AnimatePresence>
      {compareDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCompareDrawerOpen(false)}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-xs"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-[90] w-full md:w-[420px] bg-background border-l border-border/40 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="shrink-0 p-6 border-b border-border/20">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-display text-2xl font-light text-foreground">Compare Specimens</h2>
                <button
                  onClick={() => setCompareDrawerOpen(false)}
                  className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={18} strokeWidth={1.2} />
                </button>
              </div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-primary/80">
                Select up to 3 specimens to compare.
              </p>
            </div>

            {/* Search & Filters */}
            <div className="shrink-0 p-6 border-b border-border/20 flex flex-col gap-6">
              <div className="relative">
                <Search size={14} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
                <input
                  type="text"
                  placeholder="Search by code, name, breeder, bloodline..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  className="w-full h-12 pl-10 pr-4 bg-background border border-border/50 text-[11px] text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/40 transition-colors"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setActiveFilter(f)}
                    className={`px-3 h-7 text-[9px] tracking-[0.25em] uppercase border transition-colors ${
                      activeFilter === f
                        ? "border-primary/60 text-primary bg-primary/5"
                        : "border-border/40 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Specimen List */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 custom-scrollbar">
              {loading ? (
                <div className="flex flex-col gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex gap-4 p-4 border border-border/20 animate-pulse">
                      <div className="w-20 h-24 bg-foreground/5 shrink-0" />
                      <div className="flex-1 flex flex-col gap-2 py-1">
                        <div className="w-1/2 h-3 bg-foreground/5" />
                        <div className="w-3/4 h-4 bg-foreground/5" />
                        <div className="w-1/3 h-3 bg-foreground/5 mt-auto" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredFishes.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50 my-12">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/80 mb-2">No specimens found</span>
                  <span className="text-[9px] tracking-[0.2em] text-muted-foreground">Try another keyword or filter.</span>
                </div>
              ) : (
                <motion.div layout className="flex flex-col gap-4">
                  <AnimatePresence>
                    {filteredFishes.map((f) => {
                      const isSelected = compare.includes(f.id);
                      const isDisabled = !isSelected && compare.length >= 3;

                      return (
                        <motion.div
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          key={f.id}
                          onClick={() => !isDisabled && handleCardClick(f.id)}
                          whileTap={!isDisabled ? { scale: 0.98 } : {}}
                          className={`relative flex gap-4 p-3 transition-all duration-500 cursor-pointer ${
                            isSelected
                              ? "bg-primary/5 border border-primary shadow-[0_0_15px_rgba(166,124,46,0.1)]"
                              : isDisabled
                              ? "bg-background border border-border/10 opacity-40 cursor-not-allowed"
                              : "bg-background border border-border/30 hover:border-primary/40 hover:shadow-[0_0_15px_rgba(166,124,46,0.05)]"
                          }`}
                        >
                          <div className="w-20 h-24 shrink-0 bg-zinc-950 relative overflow-hidden flex items-center justify-center">
                            {f.imageUrl ? (
                              <img src={f.imageUrl} alt={f.name} className="w-full h-full object-contain" />
                            ) : (
                              <span className="text-[8px] text-foreground/30 font-display">{f.code}</span>
                            )}
                          </div>
                          
                          <div className="flex-1 flex flex-col justify-between py-0.5 overflow-hidden">
                            <div className="flex flex-col gap-0.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[8px] tracking-[0.3em] uppercase text-primary/80 truncate">{f.code}</span>
                                {renderStatusBadge(f.status)}
                              </div>
                              <h3 className="text-sm font-light text-foreground truncate mt-1">{f.name}</h3>
                              <span className="text-[9px] tracking-[0.1em] text-muted-foreground/70 truncate">
                                {f.species} {f.size ? `· ${f.size} cm` : ""}
                              </span>
                            </div>

                            <div className="flex items-center justify-between mt-3">
                              <div className="flex flex-col gap-0.5 max-w-[50%]">
                                {f.breeder && <span className="text-[8px] tracking-wider uppercase text-muted-foreground truncate">{f.breeder}</span>}
                                {f.bloodline && <span className="text-[8px] tracking-wider uppercase text-muted-foreground truncate">{f.bloodline}</span>}
                              </div>
                              <span className="text-xs text-primary/95 font-light">{formatIDR(f.price)}</span>
                            </div>
                          </div>

                          {/* Selected Check Indicator */}
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-5 h-5 bg-background border border-primary flex items-center justify-center rounded-full"
                            >
                              <Check size={10} strokeWidth={2} className="text-primary" />
                            </motion.div>
                          )}
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="shrink-0 p-6 border-t border-border/20 bg-background/95 backdrop-blur-md flex flex-col gap-4">
              <div className="flex items-center justify-between text-[10px] tracking-[0.3em] uppercase">
                <span className="text-muted-foreground">Selected</span>
                <span className="text-primary/90">{compare.length} / 3</span>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setCompareDrawerOpen(false)}
                  className="flex-1 h-12 border border-border/40 text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground hover:border-border transition-colors duration-500"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setCompareDrawerOpen(false);
                    if (compare.length > 0) router.push("/compare");
                  }}
                  disabled={compare.length === 0}
                  className="flex-1 h-12 bg-primary text-[10px] tracking-[0.3em] uppercase text-primary-foreground hover:bg-primary-hover disabled:opacity-50 disabled:hover:bg-primary transition-colors duration-500"
                >
                  Compare
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
