import { motion } from "framer-motion";
import { Moon, Sun, Droplet } from "lucide-react";
import { useTheme, type Theme } from "../store/theme";

const items: { id: Theme; Icon: typeof Moon; label: string }[] = [
  { id: "dark", Icon: Moon, label: "Dark" },
  { id: "light", Icon: Sun, label: "Light" },
  { id: "emerald", Icon: Droplet, label: "Emerald" },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className={`relative inline-flex items-center p-[3px] rounded-full border backdrop-blur-xl transition-colors duration-700 ${
        isLight
          ? "bg-black/[0.04] border-black/10"
          : theme === "emerald"
          ? "bg-emerald-400/[0.06] border-emerald-300/15"
          : "bg-white/[0.04] border-white/10"
      }`}
    >
      {items.map(({ id, Icon, label }) => {
        const active = theme === id;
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
                    : id === "emerald"
                    ? "bg-emerald-300/15 shadow-[0_0_22px_-4px_rgba(52,211,153,0.6)] border border-emerald-300/30"
                    : "bg-white/10 shadow-[0_0_18px_-4px_rgba(255,210,140,0.45)] border border-white/15"
                }`}
              />
            )}
            <Icon
              size={12}
              strokeWidth={1.3}
              className={`relative z-10 transition-colors duration-500 ${
                active
                  ? id === "light"
                    ? "text-amber-800"
                    : id === "emerald"
                    ? "text-emerald-200"
                    : "text-amber-200"
                  : isLight
                  ? "text-zinc-500"
                  : "text-white/45"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
