"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ScrollCounter() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const update = () => {
      const limit =
        document.documentElement.scrollHeight - window.innerHeight;
      const p = limit > 0 ? (window.scrollY / limit) * 100 : 0;
      setPct(Math.min(100, Math.max(0, Math.round(p))));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 3, duration: 1 }}
      className="fixed bottom-8 left-6 z-50 hidden items-center gap-3 md:flex lg:left-12"
      aria-hidden
    >
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-white/12 animate-spin [animation-duration:10s]" />
        <span className="absolute inset-0.5 rounded-full border border-white/5 border-t-blue-400/40 animate-spin-slow" />
        <span className="font-display text-[9px] font-bold text-white/50">N</span>
      </div>
      <div className="font-mono text-[10px] tracking-widest text-white/30">
        <span className="tabular-nums text-white/50">
          {String(pct).padStart(3, "0")}
        </span>
        <span className="ml-1">%</span>
      </div>
    </motion.div>
  );
}
