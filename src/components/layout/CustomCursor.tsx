"use client";

import { motion } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useMousePosition } from "@/hooks/useMousePosition";

export function CustomCursor() {
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const { x, y } = useMousePosition();

  if (!isFinePointer) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] mix-blend-difference"
        animate={{ x: x - 24, y: y - 24 }}
        transition={{ type: "spring", stiffness: 400, damping: 28, mass: 0.4 }}
      >
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border border-white/60 animate-spin-slow" />
          <div className="absolute inset-1 rounded-full border border-dashed border-white/25 animate-spin [animation-duration:5s]" />
        </div>
      </motion.div>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9997]"
        animate={{ x: x - 3, y: y - 3 }}
        transition={{ type: "spring", stiffness: 900, damping: 35 }}
      >
        <div className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.9)]" />
      </motion.div>
    </>
  );
}
