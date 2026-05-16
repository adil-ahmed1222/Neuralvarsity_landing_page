"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { UNIVERSE_COUNT, UNIVERSES } from "@/lib/universes";
import { useUniverseScroll } from "@/hooks/useUniverseScroll";

type ExperienceState = {
  scroll: number;
  mouse: { x: number; y: number };
  intensity: number;
  ready: boolean;
  setReady: (v: boolean) => void;
  universeIndex: number;
  universeBlend: number;
  universeWeights: number[];
  activeUniverse: (typeof UNIVERSES)[number];
};

const defaultWeights = Array(UNIVERSE_COUNT).fill(0);
defaultWeights[0] = 1;

const ExperienceContext = createContext<ExperienceState | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [scroll, setScroll] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const [universeIndex, setUniverseIndex] = useState(0);
  const [universeBlend, setUniverseBlend] = useState(0);
  const [universeWeights, setUniverseWeights] = useState(defaultWeights);

  const onUniverseUpdate = useCallback(
    (s: { index: number; blend: number; weights: number[] }) => {
      setUniverseIndex(s.index);
      setUniverseBlend(s.blend);
      setUniverseWeights(s.weights);
    },
    []
  );

  useUniverseScroll(onUniverseUpdate);

  useEffect(() => {
    const updateScroll = () => {
      const limit =
        document.documentElement.scrollHeight - window.innerHeight;
      setScroll(limit > 0 ? window.scrollY / limit : 0);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const u = UNIVERSES[universeIndex];
    document.documentElement.style.setProperty(
      "--universe-vignette",
      u.vignette
    );
  }, [universeIndex]);

  const intensity = useMemo(
    () => 0.85 + scroll * 1.15 + universeWeights[1] * 0.3,
    [scroll, universeWeights]
  );

  const activeUniverse = UNIVERSES[universeIndex];

  const value = useMemo(
    () => ({
      scroll,
      mouse,
      intensity,
      ready,
      setReady,
      universeIndex,
      universeBlend,
      universeWeights,
      activeUniverse,
    }),
    [
      scroll,
      mouse,
      intensity,
      ready,
      universeIndex,
      universeBlend,
      universeWeights,
      activeUniverse,
    ]
  );

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used within ExperienceProvider");
  }
  return ctx;
}
