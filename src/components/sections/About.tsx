"use client";

import { motion } from "framer-motion";
import { SplitText } from "@/components/ui/split-text";
import { TRAINING_AREAS } from "@/lib/constants";

export function About() {
  return (
    <section
      id="about"
      data-universe="1"
      className="universe-section relative flex min-h-[100dvh] flex-col justify-center py-24"
    >
      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 text-[10px] uppercase tracking-[0.45em] text-amber-200/50"
        >
          Universe 02 · Energy Sphere
        </motion.p>

        <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-white/40">
          NeuralVarsity Overview
        </p>

        <SplitText
          text="Transforming students into AI engineers."
          as="h2"
          className="max-w-4xl font-display text-3xl font-bold leading-[1.05] text-white md:text-5xl lg:text-6xl"
        />

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 max-w-2xl text-base leading-[1.85] text-white/45 md:text-lg"
        >
          Transforming students into AI engineers through immersive AI
          education. Practical, project-based training across the full AI
          stack.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 1 }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TRAINING_AREAS.map((area, i) => (
            <div
              key={area}
              className="panel-float rounded-xl p-6 transition-all hover:border-amber-400/20"
            >
              <span className="font-mono text-[10px] text-amber-300/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-4 font-display text-lg text-white/90">{area}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
