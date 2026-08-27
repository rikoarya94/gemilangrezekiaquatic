"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, ShoppingBag, User, LogOut } from "lucide-react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { useCustomerStore } from "@/store/customer-store";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "Vault", to: "/products" },
  { label: "Heritage", to: "/heritage" },
  { label: "Article", to: "/article" },
  { label: "About", to: "/about" },
];

interface NavbarProps {
  cartCount: number;
  userName?: string | null;
}

export function Navbar({ cartCount, userName }: NavbarProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const { setSearchOpen } = useCustomerStore();

  const shellClass = "bg-background/80 border-border/10";
  const logoSub = "text-foreground/80";
  const accent = "text-primary/90";
  const linkBase = "text-muted-foreground hover:text-foreground";
  const btnBase = "border-border text-muted-foreground hover:border-primary/40 hover:text-primary/90";
  const indicatorBg = "bg-primary/70";

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-3xl border-b transition-colors duration-700 ${shellClass}`}>
        <div className="max-w-375 mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-8">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <span className={`text-[10px] tracking-[0.32em] font-light ${accent}`}>GEMILANG</span>
            <span className={`text-[10px] tracking-[0.32em] font-light hidden sm:inline ${logoSub}`}>REZEKI AQUATIC</span>
          </Link>

          <div
            className="hidden lg:flex items-center gap-2 relative mx-auto"
            onMouseLeave={() => setHovered(null)}
          >
            {links.map((l) => {
              const cls = `relative px-5 py-2 text-[11px] tracking-[0.3em] uppercase transition-colors duration-500 ${linkBase}`;
              const indicator = hovered === l.label && (
                <motion.span
                  layoutId="nav-indicator"
                  className={`absolute inset-x-4 -bottom-0.5 h-px ${indicatorBg}`}
                  transition={{ type: "spring", mass: 1, stiffness: 50, damping: 20 }}
                />
              );
              return (
                <Link key={l.label} href={l.to} onMouseEnter={() => setHovered(l.label)} className={cls}>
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
              href="/cart"
              aria-label="Cart"
              className={`relative w-9 h-9 flex items-center justify-center border rounded-full transition-all duration-500 ${btnBase}`}
            >
              <ShoppingBag size={13} strokeWidth={1.2} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full text-[9px] flex items-center justify-center bg-primary text-primary-foreground">{cartCount}</span>
              )}
            </Link>
            {userName ? (
              <div className="flex items-center gap-3">
                <Link
                  href="/user"
                  className={`hidden md:inline text-[10px] tracking-[0.2em] uppercase transition-colors text-muted-foreground hover:text-foreground`}
                >
                  {userName}
                </Link>
                <Link
                  href="/user"
                  aria-label="Profile"
                  title="My Profile"
                  className={`w-9 h-9 flex items-center justify-center border rounded-full transition-all duration-500 ${btnBase}`}
                >
                  <User size={13} strokeWidth={1.2} />
                </Link>
                <button
                  onClick={() => signOut()}
                  aria-label="Logout"
                  title="Logout"
                  className={`w-9 h-9 flex items-center justify-center border rounded-full transition-all duration-500 ${btnBase}`}
                >
                  <LogOut size={13} strokeWidth={1.2} />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                aria-label="Login"
                className={`w-9 h-9 flex items-center justify-center border rounded-full transition-all duration-500 ${btnBase}`}
              >
                <User size={13} strokeWidth={1.2} />
              </Link>
            )}
            <div className="hidden sm:flex"><ThemeToggle /></div>
            <button
              className="lg:hidden w-10 h-10 flex items-center justify-center text-foreground/80"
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
            className="fixed inset-0 z-[70] backdrop-blur-2xl lg:hidden bg-background/95"
          >
            <div className="flex items-center justify-between px-6 h-20 border-b border-border/20">
              <span className={`text-[10px] tracking-[0.3em] ${accent}`}>GEMILANG REZEKI AQUATIC</span>
              <button onClick={() => setOpen(false)} className="w-10 h-10 flex items-center justify-center text-foreground/80">
                <X size={18} strokeWidth={1.2} />
              </button>
            </div>
            <div className="px-8 pt-16 flex flex-col gap-7">
              {links.map((l, i) => {
                const cls = "text-3xl font-display font-light tracking-wide text-foreground/90 hover:text-primary transition-colors";
                return (
                  <motion.div
                    key={l.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", mass: 1, stiffness: 50, damping: 20, delay: 0.1 + i * 0.07 }}
                  >
                    <Link href={l.to} onClick={() => setOpen(false)} className={cls}>{l.label}</Link>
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
