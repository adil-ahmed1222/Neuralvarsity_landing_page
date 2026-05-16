"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export function AISphere() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      container.style.setProperty("--rx", `${y * 15}deg`);
      container.style.setProperty("--ry", `${-x * 15}deg`);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex h-[320px] w-[320px] items-center justify-center md:h-[420px] md:w-[420px] lg:h-[480px] lg:w-[480px]"
      style={
        {
          "--rx": "0deg",
          "--ry": "0deg",
        } as React.CSSProperties
      }
    >
      <div
        className="relative h-full w-full"
        style={{
          transform: "perspective(800px) rotateX(var(--rx)) rotateY(var(--ry))",
          transition: "transform 0.15s ease-out",
        }}
      >
        <MotionSphereGlow />
        <MotionSphereRings />
        <MotionSphereCore />
        <MotionSphereOrbit duration={20} direction={1} />
        <MotionSphereOrbit duration={30} direction={-1} inset />
      </div>
    </motion.div>
  );
}

function MotionSphereGlow() {
  return (
    <div className="absolute inset-0 animate-pulse-glow rounded-full bg-blue-500/20 blur-[80px]" />
  );
}

function MotionSphereRings() {
  return (
    <>
      <div className="absolute inset-[10%] rounded-full border border-blue-400/20" />
      <div className="absolute inset-[15%] rounded-full border border-blue-500/30 bg-gradient-to-br from-blue-600/20 via-transparent to-indigo-600/20 backdrop-blur-sm">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(96,165,250,0.4),transparent_60%)]" />
      </div>
    </>
  );
}

function MotionSphereCore() {
  return (
    <div className="absolute inset-[30%] rounded-full bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-700 shadow-[0_0_80px_rgba(59,130,246,0.6),inset_0_0_40px_rgba(255,255,255,0.2)]">
      <div className="absolute inset-2 rounded-full bg-gradient-to-tl from-white/30 to-transparent opacity-60" />
    </div>
  );
}

function MotionSphereOrbit({
  duration,
  direction,
  inset = false,
}: {
  duration: number;
  direction: 1 | -1;
  inset?: boolean;
}) {
  return (
    <motion.div
      animate={{ rotate: direction * 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
      className={inset ? "absolute inset-[5%]" : "absolute inset-0"}
    >
      {inset ? (
        <div className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-blue-300 shadow-[0_0_8px_rgba(147,197,253,0.8)]" />
      ) : (
        <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
      )}
    </motion.div>
  );
}
