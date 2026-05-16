"use client";

import { ExperienceProvider } from "@/context/ExperienceContext";
import { ExperienceShell } from "@/components/experience/ExperienceShell";
import { SmoothScroll } from "./SmoothScroll";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { ScrollCounter } from "@/components/layout/ScrollCounter";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ExperienceProvider>
      <SmoothScroll>
        <LoadingScreen />
        <CustomCursor />
        <ScrollProgress />
        <ScrollCounter />
        <ExperienceShell>{children}</ExperienceShell>
      </SmoothScroll>
    </ExperienceProvider>
  );
}
