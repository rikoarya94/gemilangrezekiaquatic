"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, ChevronDown, ChevronUp, X } from "lucide-react";
import Link from "next/link";
import { formatIDR } from "@/data/static-content";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

interface FishItem {
  id: string;
  code: string;
  name: string | null;
  price: number;
  stock: number;
  size: number | null;
  status: string;
  productName: string;
  productSlug: string;
  origin: string | null;
  imageUrl: string | null;
  breederName: string | null;
  bloodlineName: string | null;
}

interface FilterSectionProps {
  title: string;
  options: string[];
  selected: string[];
  onChange: (option: string) => void;
}

function FilterSection({ title, options, selected, onChange }: FilterSectionProps) {
  const [open, setOpen] = useState(true);
  
  if (options.length === 0) return null;

  return (
    <div className="border-b border-border pb-6">
      <button 
        onClick={() => setOpen(!open)} 
        className="w-full flex items-center justify-between text-[10px] tracking-[0.3em] uppercase text-foreground mb-4"
      >
        <span>{title}</span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && (
        <div className="flex flex-col gap-3 max-h-[240px] overflow-y-auto pr-2 custom-scrollbar">
          {options.map(opt => (
            <label key={opt} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                className="sr-only" 
                checked={selected.includes(opt)}
                onChange={() => onChange(opt)}
              />
              <div className={`w-4 h-4 border transition-colors flex items-center justify-center ${selected.includes(opt) ? 'bg-primary border-primary' : 'border-border group-hover:border-primary/50'}`}>
                {selected.includes(opt) && <div className="w-1.5 h-1.5 bg-background" />}
              </div>
              <span className={`text-xs font-light transition-colors ${selected.includes(opt) ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                {opt}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export function ShopGrid({ 
  fishes, 
  categories, 
  breeders, 
  bloodlines 
}: { 
  fishes: FishItem[]; 
  categories: string[]; 
  breeders: string[]; 
  bloodlines: string[];
}) {
  const [q, setQ] = useState("");
  const [maxPrice, setMaxPrice] = useState(400_000_000);
  
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBreeders, setSelectedBreeders] = useState<string[]>([]);
  const [selectedBloodlines, setSelectedBloodlines] = useState<string[]>([]);
  
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const toggleFilter = (list: string[], setList: (l: string[]) => void, item: string) => {
    if (list.includes(item)) setList(list.filter(i => i !== item));
    else setList([...list, item]);
  };

  const list = useMemo(() => {
    const t = q.toLowerCase();
    return fishes.filter((p) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.productName)) return false;
      if (selectedBreeders.length > 0 && (!p.breederName || !selectedBreeders.includes(p.breederName))) return false;
      if (selectedBloodlines.length > 0 && (!p.bloodlineName || !selectedBloodlines.includes(p.bloodlineName))) return false;
      
      if (p.price > maxPrice) return false;
      if (t && ![p.name, p.code, p.productName, p.origin, p.breederName, p.bloodlineName].filter(Boolean).join(" ").toLowerCase().includes(t)) return false;
      return true;
    });
  }, [selectedCategories, selectedBreeders, selectedBloodlines, q, maxPrice, fishes]);

  const activeFiltersCount = selectedCategories.length + selectedBreeders.length + selectedBloodlines.length;

  return (
    <main className="bg-background text-foreground min-h-screen pt-12 pb-32">
      <div className="max-w-375 mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-6 mb-16">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-primary/40" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">Collector Vault</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-light leading-[1.02] tracking-tight max-w-4xl">
            The complete <em className="text-primary/90 not-italic">specimen archive</em>.
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex items-center justify-between border-b border-border pb-4">
            <button 
              onClick={() => setMobileFilterOpen(true)}
              className="flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-foreground"
            >
              <SlidersHorizontal size={14} /> 
              Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>
            <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
              {list.length} Results
            </div>
          </div>

          {/* Sidebar Filters */}
          <aside className={`
            fixed inset-0 z-50 bg-background/95 backdrop-blur-xl p-6 overflow-y-auto transition-transform duration-500 lg:static lg:block lg:col-span-3 lg:p-0 lg:bg-transparent lg:backdrop-blur-none lg:z-auto lg:translate-x-0
            ${mobileFilterOpen ? "translate-x-0" : "-translate-x-full"}
          `}>
            <div className="flex items-center justify-between lg:hidden mb-8">
              <span className="text-[10px] tracking-[0.3em] uppercase">Filters</span>
              <button onClick={() => setMobileFilterOpen(false)}><X size={20} /></button>
            </div>

            <div className="flex flex-col gap-8 sticky top-24">
              
              <div className="border-b border-border pb-6">
                <span className="block text-[10px] tracking-[0.3em] uppercase text-foreground mb-6">Search</span>
                <div className="flex items-center gap-3 border border-border px-4 h-10 w-full bg-background">
                  <Search size={13} strokeWidth={1.2} className="text-muted-foreground/70" />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search specimen..."
                    className="flex-1 bg-transparent text-xs text-foreground placeholder-muted-foreground focus:outline-none"
                  />
                </div>
              </div>

              <div className="border-b border-border pb-6">
                <div className="flex items-center justify-between text-[10px] tracking-[0.3em] uppercase text-foreground mb-6">
                  <span>Max Price</span>
                  <span className="text-primary/90">{formatIDR(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min={10_000_000}
                  max={400_000_000}
                  step={5_000_000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              <FilterSection 
                title="Categories" 
                options={categories} 
                selected={selectedCategories} 
                onChange={(c) => toggleFilter(selectedCategories, setSelectedCategories, c)} 
              />
              
              <FilterSection 
                title="Breeders" 
                options={breeders} 
                selected={selectedBreeders} 
                onChange={(b) => toggleFilter(selectedBreeders, setSelectedBreeders, b)} 
              />
              
              <FilterSection 
                title="Bloodlines" 
                options={bloodlines} 
                selected={selectedBloodlines} 
                onChange={(b) => toggleFilter(selectedBloodlines, setSelectedBloodlines, b)} 
              />
              
              {activeFiltersCount > 0 && (
                <button 
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedBreeders([]);
                    setSelectedBloodlines([]);
                    setMaxPrice(400_000_000);
                    setQ("");
                  }}
                  className="text-[10px] tracking-[0.3em] uppercase text-primary hover:text-primary-hover text-left transition-colors"
                >
                  Clear All Filters
                </button>
              )}

            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-9 flex flex-col gap-8">
            <div className="hidden lg:flex items-center justify-between text-[10px] tracking-[0.3em] uppercase text-muted-foreground pb-4 border-b border-border">
              <span>Showing {list.length} Specimens</span>
              {activeFiltersCount > 0 && <span>{activeFiltersCount} Active Filters</span>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {list.map((p, i) => (
                <motion.article
                  key={p.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: Math.min(i, 8) * 0.04 }}
                  className="group flex flex-col bg-background/40 border border-border hover:border-primary/30 transition-colors duration-700"
                >
                  <Link href={`/products/${p.code}`} className="relative aspect-4/5 overflow-hidden block">
                    {p.imageUrl ? (
                      <img
                        src={p.imageUrl}
                        alt={p.name || p.code}
                        className="absolute inset-0 w-full h-full object-contain scale-100 group-hover:scale-105 transition-transform duration-1400"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center text-foreground/20 font-display text-3xl">
                        {p.code}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 px-2.5 py-1 bg-background/40 backdrop-blur-xl border border-border">
                      <span className="text-[9px] tracking-[0.25em] uppercase text-primary/90">{p.code}</span>
                    </div>
                  </Link>
                  <div className="p-6 flex flex-col gap-4">
                    <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground/70">
                      {p.productName}{p.origin ? ` · ${p.origin}` : ""}
                    </span>
                    <Link href={`/products/${p.code}`}>
                      <h3 className="font-display text-xl font-light leading-tight hover:text-primary transition-colors">
                        {p.name || p.productName}
                      </h3>
                    </Link>
                    {p.size && (
                      <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground/70">{p.size} cm</span>
                    )}
                    <div className="pt-4 border-t border-border flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-primary/90 font-light">{formatIDR(p.price)}</span>
                        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground/70">{p.stock} in stock</span>
                      </div>
                      <div className="flex flex-col gap-1 mt-1 text-[9px] tracking-wider text-muted-foreground/50 uppercase">
                        {p.breederName && <span>Breeder: {p.breederName}</span>}
                        {p.bloodlineName && <span>Bloodline: {p.bloodlineName}</span>}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {list.length === 0 && (
              <div className="py-32 text-center border border-dashed border-border">
                <p className="text-sm text-muted-foreground font-light mb-4">No specimens found matching your criteria.</p>
                <button 
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedBreeders([]);
                    setSelectedBloodlines([]);
                    setMaxPrice(400_000_000);
                    setQ("");
                  }}
                  className="text-[10px] tracking-[0.3em] uppercase text-primary hover:text-primary-hover transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
