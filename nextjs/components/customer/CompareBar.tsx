"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { X, GitCompareArrows, ChevronUp } from "lucide-react";
import { useCustomerStore } from "@/store/customer-store";

interface CompareItem {
  id: string;
  name: string;
  imageUrl: string | null;
}

export function CompareBar() {
  const { compare, removeCompare } = useCustomerStore();
  const [expanded, setExpanded] = useState(false);
  const [items, setItems] = useState<CompareItem[]>([]);

  useEffect(() => {
    if (compare.length === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setItems([]);
      return;
    }
    
    // Fetch basic details for the compared items
    fetch(`/api/compare?ids=${compare.join(",")}`)
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch(console.error);
  }, [compare]);

  return (
    <AnimatePresence>
      {items.length > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", mass: 1, stiffness: 60, damping: 22 }}
          onMouseEnter={() => setExpanded(true)}
          onMouseLeave={() => setExpanded(false)}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-75"
        >
          <motion.div
            layout
            transition={{ type: "spring", mass: 1, stiffness: 70, damping: 22 }}
            className="bg-zinc-950/70 backdrop-blur-2xl border border-white/8 rounded-full shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {!expanded ? (
              <button
                onClick={() => setExpanded(true)}
                className="flex items-center gap-2.5 px-4 h-10"
              >
                <GitCompareArrows size={12} strokeWidth={1.3} className="text-amber-200/90" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/80">
                  Compare · {items.length}/3
                </span>
                <ChevronUp size={11} strokeWidth={1.4} className="text-white/40" />
              </button>
            ) : (
              <div className="flex items-center gap-3 px-3 py-2">
                <div className="flex items-center gap-1.5 pl-2 pr-3 border-r border-white/8">
                  <GitCompareArrows size={12} strokeWidth={1.3} className="text-amber-200/90" />
                  <span className="text-[9px] tracking-[0.3em] uppercase text-amber-200/80">
                    {items.length}/3
                  </span>
                </div>
                <ul className="flex gap-1.5">
                  {items.map((p) => (
                    <li
                      key={p.id}
                      className="flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-full border border-white/8"
                    >
                      {p.imageUrl ? (
                        <img src={p.imageUrl} alt="" className="w-6 h-6 rounded-full object-cover" />
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-zinc-900" />
                      )}
                      <span className="text-[10px] text-white/70 truncate max-w-25">{p.name}</span>
                      <button onClick={() => removeCompare(p.id)} className="text-white/40 hover:text-amber-200">
                        <X size={10} strokeWidth={1.5} />
                      </button>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/compare"
                  className="h-8 px-4 rounded-full border border-amber-300/40 bg-amber-300/6 flex items-center text-[10px] tracking-[0.3em] uppercase text-amber-100 hover:bg-amber-300/12 transition-colors"
                >
                  Compare
                </Link>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
