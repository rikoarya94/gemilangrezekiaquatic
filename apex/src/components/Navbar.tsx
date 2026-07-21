import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "react-use-cart";
import { useShop } from "../store/shop";
import { useTheme } from "../store/theme";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "Vault", to: "/shop" as const },
  { label: "Heritage", to: "/heritage" as const },
  { label: "Collections", to: "/compare" as const },
  { label: "Atelier", to: "/atelier" as const },
  { label: "Blog", to: "/blog" as const },
  { label: "About", to: "/about" as const },
];

export function Navbar() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const { setSearchOpen } = useShop();
  const { totalItems } = useCart();
  const { theme } = useTheme();
  const isLight = theme === "light";
  const isEmerald = theme === "emerald";

  const shellClass = isLight
    ? "bg-white/55 border-black/[0.05]"
    : isEmerald
    ? "bg-emerald-950/40 border-emerald-300/[0.06]"
    : "bg-black/30 border-white/[0.03]";
  const logoSub = isLight ? "text-zinc-700" : isEmerald ? "text-emerald-100/80" : "text-white/80";
  const accent = isLight ? "text-amber-700/90" : isEmerald ? "text-emerald-300/90" : "text-amber-300/90";
  const linkBase = isLight
    ? "text-zinc-700 hover:text-zinc-950"
    : isEmerald
    ? "text-emerald-100/70 hover:text-emerald-50"
    : "text-white/70 hover:text-white";
  const btnBase = isLight
    ? "border-black/10 text-zinc-700 hover:border-amber-700/40 hover:text-amber-800"
    : isEmerald
    ? "border-emerald-300/15 text-emerald-100/80 hover:border-emerald-300/40 hover:text-emerald-100"
    : "border-white/10 text-white/70 hover:border-amber-300/40 hover:text-amber-200";
  const indicatorBg = isLight ? "bg-amber-700/70" : isEmerald ? "bg-emerald-300/80" : "bg-amber-400/70";
  

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-3xl border-b transition-colors duration-700 ${shellClass}`}>
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-8">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <span className={`text-[10px] tracking-[0.32em] font-light ${accent}`}>GEMILANG</span>
            <span className={`text-[10px] tracking-[0.32em] font-light hidden sm:inline ${logoSub}`}>REZEKI AQUATIC</span>
          </Link>

          <div
            className="hidden lg:flex items-center gap-2 relative mx-auto"
            onMouseLeave={() => setHovered(null)}
          >
            {links.map((l) => {
              const isHash = typeof l.to === "string" && l.to.includes("#");
              const cls = `relative px-5 py-2 text-[11px] tracking-[0.3em] uppercase transition-colors duration-500 ${linkBase}`;
              const indicator = hovered === l.label && (
                <motion.span
                  layoutId="nav-indicator"
                  className={`absolute inset-x-4 -bottom-0.5 h-px ${indicatorBg}`}
                  transition={{ type: "spring", mass: 1, stiffness: 50, damping: 20 }}
                />
              );
              if (isHash) {
                return (
                  <a key={l.label} href={l.to as string} onMouseEnter={() => setHovered(l.label)} className={cls}>
                    {indicator}{l.label}
                  </a>
                );
              }
              return (
                <Link key={l.label} to={l.to as any} onMouseEnter={() => setHovered(l.label)} className={cls}>
                  {indicator}{l.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className={`w-9 h-9 flex items-center justify-center border rounded-full transition-all duration-500 ${btnBase}`}
            >
              <Search size={13} strokeWidth={1.2} />
            </button>
            <Link
              to="/cart"
              aria-label="Cart"
              className={`relative w-9 h-9 flex items-center justify-center border rounded-full transition-all duration-500 ${btnBase}`}
            >
              <ShoppingBag size={13} strokeWidth={1.2} />
              {totalItems > 0 && (
                <span className={`absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full text-[9px] flex items-center justify-center ${
                  isLight ? "bg-amber-700 text-white" : isEmerald ? "bg-emerald-300 text-emerald-950" : "bg-amber-300 text-black"
                }`}>{totalItems}</span>
              )}
            </Link>
            <div className="hidden sm:flex"><ThemeToggle /></div>
            <button
              className={`lg:hidden w-10 h-10 flex items-center justify-center ${
                isLight ? "text-zinc-800" : isEmerald ? "text-emerald-100" : "text-white/80"
              }`}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={18} strokeWidth={1.2} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed inset-0 z-[70] backdrop-blur-2xl lg:hidden ${
              isLight ? "bg-white/95" : isEmerald ? "bg-emerald-950/95" : "bg-black/95"
            }`}
          >
            <div className={`flex items-center justify-between px-6 h-20 border-b ${
              isLight ? "border-black/[0.06]" : isEmerald ? "border-emerald-300/[0.08]" : "border-white/[0.04]"
            }`}>
              <span className={`text-[10px] tracking-[0.3em] ${accent}`}>GEMILANG REZEKI AQUATIC</span>
              <button onClick={() => setOpen(false)} className={`w-10 h-10 flex items-center justify-center ${
                isLight ? "text-zinc-800" : isEmerald ? "text-emerald-100" : "text-white/80"
              }`}>
                <X size={18} strokeWidth={1.2} />
              </button>
            </div>
            <div className="px-8 pt-16 flex flex-col gap-7">
              {links.map((l, i) => {
                const isHash = typeof l.to === "string" && l.to.includes("#");
                const cls = `text-3xl font-display font-light tracking-wide ${
                  isLight ? "text-zinc-900" : isEmerald ? "text-emerald-50" : "text-white/90"
                }`;
                const props = { onClick: () => setOpen(false), className: cls };
                return (
                  <motion.div
                    key={l.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", mass: 1, stiffness: 50, damping: 20, delay: 0.1 + i * 0.07 }}
                  >
                    {isHash ? <a href={l.to as string} {...props}>{l.label}</a> : <Link to={l.to as any} {...props}>{l.label}</Link>}
                  </motion.div>
                );
              })}
              <div className="mt-6"><ThemeToggle /></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
