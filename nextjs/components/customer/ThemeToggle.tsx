"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const items: { id: string; Icon: typeof Moon; label: string }[] = [
  { id: "dark", Icon: Moon, label: "Dark" },
  { id: "light", Icon: Sun, label: "Light" },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  const currentTheme = mounted ? theme : "dark";

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className={`relative inline-flex items-center p-[3px] rounded-full border backdrop-blur-xl transition-colors duration-700 ${
        currentTheme === "light"
          ? "bg-background/[0.04] border-black/10"
          : "bg-white/[0.04] border-border"
      }`}
    >
      {items.map(({ id, Icon, label }) => {
        const active = currentTheme === id;
        return (
          <button
            key={id}
            role="radio"
            aria-checked={active}
            aria-label={label}
            onClick={() => setTheme(id)}
            className="relative w-7 h-7 flex items-center justify-center"
          >
            {active && (
              <motion.span
                layoutId="theme-pill"
                transition={{ type: "spring", mass: 1, stiffness: 60, damping: 22 }}
                className={`absolute inset-0 rounded-full ${
                  id === "light"
                    ? "bg-white shadow-[0_0_18px_-4px_rgba(180,140,80,0.55)]"
                    : "bg-white/10 shadow-[0_0_18px_-4px_rgba(255,210,140,0.45)] border border-border"
                }`}
              />
            )}
            <Icon
              size={12}
              strokeWidth={1.3}
              className={`relative z-10 transition-colors duration-500 ${
                active
                  ? id === "light"
                    ? "text-primary"
                    : "text-primary"
                  : currentTheme === "light"
                    ? "text-zinc-500"
                    : "text-foreground/45"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
