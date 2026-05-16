"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useExperience } from "@/context/ExperienceContext";

export function FinalCTA() {
  const { scroll, intensity } = useExperience();
  const boost = Math.min(1, Math.max(0, (scroll - 0.7) * 3.5));

  return (
    <section
      data-universe="0"
      className="universe-section relative flex min-h-[100dvh] items-center justify-center overflow-hidden"
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{ opacity: 0.2 + boost * 0.5 }}
        style={{
          background: `radial-gradient(ellipse at 65% 50%, rgba(59,130,246,${0.35 + boost * 0.35}), rgba(168,85,247,${0.15 + boost * 0.2}) 40%, transparent 70%)`,
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{
          duration: 4 + intensity,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute right-0 top-1/2 h-[80vh] w-[80vh] -translate-y-1/2 rounded-full bg-purple-600/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center lg:px-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-[10px] uppercase tracking-[0.5em] text-blue-400/70"
        >
          The future is now
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 80, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(2.5rem,10vw,7rem)] font-bold uppercase leading-[0.88] tracking-tight text-white"
          style={{
            textShadow: `0 0 ${60 + boost * 80}px rgba(59,130,246,${0.25 + boost * 0.35})`,
          }}
        >
          Your AI Career
          <br />
          Starts Here
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.9 }}
          className="mx-auto mt-12 max-w-xl text-base leading-relaxed text-white/40 md:text-lg"
        >
          Join NeuralVarsity.ai and become future-ready with AI.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="mt-16 flex justify-center"
        >
          <a href="#register" className="group inline-flex items-center gap-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.38em] text-white/65 group-hover:text-white">
              Apply Now
            </span>
            <span className="cta-circle cta-circle-lg">
              <ArrowRight className="h-5 w-5 text-white" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
