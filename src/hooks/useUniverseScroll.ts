"use client";

import { useEffect } from "react";
import { UNIVERSE_COUNT } from "@/lib/universes";

export type UniverseScrollState = {
  index: number;
  blend: number;
  weights: number[];
};

export function useUniverseScroll(
  onUpdate: (state: UniverseScrollState) => void
) {
  useEffect(() => {
    const calc = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-universe]")
      );
      if (!sections.length) return;

      const center = window.scrollY + window.innerHeight * 0.42;
      const weights = new Array(UNIVERSE_COUNT).fill(0);

      for (let i = 0; i < sections.length; i++) {
        const el = sections[i];
        const idx = parseInt(el.dataset.universe ?? "0", 10);
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        const mid = (top + bottom) / 2;
        const dist = Math.abs(center - mid);
        const influence = Math.max(0, 1 - dist / (window.innerHeight * 0.85));
        weights[idx] = Math.max(weights[idx], influence);
      }

      const total = weights.reduce((a, b) => a + b, 0) || 1;
      const normalized = weights.map((w) => w / total);

      let index = 0;
      let maxW = 0;
      normalized.forEach((w, i) => {
        if (w > maxW) {
          maxW = w;
          index = i;
        }
      });

      let blend = 0;
      if (index < UNIVERSE_COUNT - 1 && normalized[index + 1] > 0.05) {
        const sum = normalized[index] + normalized[index + 1];
        blend = sum > 0 ? normalized[index + 1] / sum : 0;
      }

      onUpdate({ index, blend, weights: normalized });
    };

    calc();
    window.addEventListener("scroll", calc, { passive: true });
    window.addEventListener("resize", calc);
    return () => {
      window.removeEventListener("scroll", calc);
      window.removeEventListener("resize", calc);
    };
  }, [onUpdate]);
}
