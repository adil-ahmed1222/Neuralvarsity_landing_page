"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Overview", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Register", href: "#register" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.8, duration: 1 }}
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-700",
        scrolled ? "py-3 backdrop-blur-xl bg-black/30" : "bg-transparent py-8"
      )}
    >
      <MotionSphereHeaderInner />
    </motion.header>
  );
}

function MotionSphereHeaderInner() {
  return (
    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
      <a
        href="#"
        className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-white"
      >
        NeuralVarsity
      </a>
      <nav className="hidden items-center gap-10 md:flex">
        {NAV.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-[10px] uppercase tracking-[0.3em] text-white/40 transition-colors hover:text-white"
          >
            {item.label}
          </a>
        ))}
      </nav>
      <a
        href="#register"
        className="text-[10px] uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-white"
      >
        Reserve Seat
      </a>
    </div>
  );
}
