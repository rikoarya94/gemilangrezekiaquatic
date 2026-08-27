"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function Spotlight() {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] hidden md:block"
      animate={{ x: pos.x - 300, y: pos.y - 300 }}
      transition={{ type: "spring", mass: 1, stiffness: 50, damping: 20 }}
      style={{
        width: 600,
        height: 600,
        background:
          "radial-gradient(circle, rgba(166, 124, 46, 0.15) 0%, rgba(166, 124, 46, 0.05) 30%, transparent 60%)",
        mixBlendMode: "normal",
      }}
    />
  );
}
