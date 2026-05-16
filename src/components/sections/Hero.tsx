"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useExperience } from "@/context/ExperienceContext";
import { SITE } from "@/lib/constants";
import { ease } from "@/lib/motion";

const line = {
  hidden: { y: "110%", opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 1.15, delay: 2.5 + i * 0.1, ease: ease.premium },
  }),
};

export function Hero() {
  const { setReady } = useExperience();

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2800);
    return () => clearTimeout(t);
  }, [setReady]);

  return (
    <section
      data-universe="0"
      className="universe-section relative flex min-h-[100dvh] items-end overflow-hidden"
    >
      <div className="relative z-10 flex w-full flex-col justify-end px-6 pb-20 pt-28 md:px-12 md:pb-28 lg:max-w-[55%] lg:px-16">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 1 }}
          className="mb-10 text-[10px] font-medium uppercase tracking-[0.45em] text-white/45"
        >
          Entering the neural universe
        </motion.p>

        <h1 className="font-display font-bold uppercase leading-[0.86] tracking-[-0.03em] text-white">
          {["NEURAL", "VARSITY", ".AI"].map((word, i) => (
            <span key={word} className="block overflow-hidden">
              <motion.span
                custom={i}
                variants={line}
                initial="hidden"
                animate="visible"
                className="block text-[clamp(3rem,12vw,8rem)]"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.95, duration: 1, ease: ease.premium }}
          className="mt-10 text-xl font-light tracking-tight text-white/80 md:text-2xl lg:text-3xl"
        >
          {SITE.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.15, duration: 0.95, ease: ease.premium }}
          className="mt-8 max-w-lg text-sm leading-[1.8] text-white/40 md:text-base"
        >
          {SITE.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.35, duration: 0.9, ease: ease.premium }}
          className="mt-14 flex flex-wrap items-center gap-8"
        >
          <a href="#programs" className="group inline-flex items-center gap-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-white/65 transition-colors group-hover:text-white">
              Explore Programs
            </span>
            <span className="cta-circle">
              <ArrowRight className="h-4 w-4 text-white" />
            </span>
          </a>
          <a
            href="#register"
            className="text-[11px] uppercase tracking-[0.32em] text-white/35 underline decoration-white/20 underline-offset-[6px] transition-colors hover:text-white/70"
          >
            Reserve Free Seat
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.7, duration: 1.2 }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-white/25 transition-colors hover:text-white/50"
      >
        <span className="text-[9px] uppercase tracking-[0.5em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5" strokeWidth={1} />
        </motion.div>
      </motion.a>
    </section>
  );
}
