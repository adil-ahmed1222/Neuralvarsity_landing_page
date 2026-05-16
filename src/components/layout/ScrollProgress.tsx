"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => setVisible(v > 0.02));
    return () => unsub();
  }, [scrollYProgress]);

  if (!visible) return null;

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[9990] h-[2px] origin-left bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-500"
      style={{ scaleX }}
    />
  );
}
