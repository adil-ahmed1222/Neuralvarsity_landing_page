"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { PROGRAMS } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { TiltCard } from "@/components/ui/tilt-card";
import { cn } from "@/lib/utils";

export function Programs() {
  return (
    <section
      id="programs"
      data-universe="2"
      className="universe-section relative flex min-h-[100dvh] flex-col justify-center py-32"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24 max-w-2xl"
        >
          <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-violet-400/60">
            Universe 03 · Holographic Dimension
          </p>
          <h2 className="font-display text-4xl font-bold uppercase leading-tight text-white md:text-6xl">
            Floating
            <br />
            <span className="text-gradient-blue">Learning Paths</span>
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="grid gap-10 lg:grid-cols-3"
        >
          {PROGRAMS.map((program, i) => (
            <motion.div key={program.id} variants={fadeUp} custom={i}>
              <TiltCard className="h-full [perspective:1000px]">
                <article
                  className={cn(
                    "panel-float group relative h-full overflow-hidden rounded-2xl border-glow p-8 transition-all duration-500 hover:shadow-[0_0_80px_rgba(96,165,250,0.15)]",
                    `bg-gradient-to-br ${program.gradient}`
                  )}
                >
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.2),transparent_55%)]" />
                  </div>
                  <span className="relative mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-[10px] uppercase tracking-wider text-blue-300">
                    <Clock className="h-3 w-3" />
                    {program.duration}
                  </span>
                  <h3 className="relative font-display text-lg font-semibold leading-snug text-white md:text-xl">
                    {program.title}
                  </h3>
                  <ul className="relative mt-8 flex flex-wrap gap-2">
                    {program.topics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-md border border-white/10 bg-black/20 px-2.5 py-1 text-[11px] text-white/60 backdrop-blur-sm transition-colors group-hover:border-blue-400/30 group-hover:text-white/90"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
