"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WHY_CHOOSE } from "@/lib/constants";
import { useCounter } from "@/hooks/useCounter";
import { SplitText } from "@/components/ui/split-text";
import {
  Users,
  FolderKanban,
  Briefcase,
  Brain,
  Compass,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ICONS = [Users, FolderKanban, Briefcase, Brain, Compass];

export function WhyChoose() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { count, ref: counterRef } = useCounter(1000, 2500);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const cards = grid.querySelectorAll("[data-metric]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 80, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      data-universe="3"
      className="universe-section relative flex min-h-[100dvh] flex-col justify-center py-32"
    >
      <div className="relative mx-auto mb-20 max-w-7xl px-6 lg:px-12">
        <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-cyan-400/50">
          Universe 04 · Neural Grid
        </p>
        <SplitText
          text="Built for the intelligence era."
          as="h2"
          className="font-display text-4xl font-bold uppercase text-white md:text-6xl"
        />
      </div>

      <div
        ref={gridRef}
        className="relative mx-auto grid max-w-6xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-12"
      >
        {WHY_CHOOSE.map((item, i) => {
          const Icon = ICONS[i];
          return (
            <MotionSphereWhyChooseMetric
              key={item.label}
              item={item}
              Icon={Icon}
              count={count}
              counterRef={counterRef}
              index={i}
            />
          );
        })}
      </div>
    </section>
  );
}

function MotionSphereWhyChooseMetric({
  item,
  Icon,
  count,
  counterRef,
  index,
}: {
  item: (typeof WHY_CHOOSE)[number];
  Icon: typeof Users;
  count: number;
  counterRef: React.RefObject<HTMLDivElement | null>;
  index: number;
}) {
  return (
    <div data-metric className="panel-float rounded-2xl p-8 md:p-10">
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-[10px] uppercase tracking-[0.3em] text-white/35">
        {item.label}
      </p>
      {item.value !== null ? (
        <p
          ref={index === 0 ? counterRef : undefined}
          className="mt-3 font-display text-5xl font-bold text-gradient-blue md:text-6xl"
        >
          {count}
          {item.suffix}
        </p>
      ) : (
        <p className="mt-3 font-display text-3xl font-bold text-white">
          {item.text}
        </p>
      )}
    </div>
  );
}
