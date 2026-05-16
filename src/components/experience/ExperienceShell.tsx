"use client";

import dynamic from "next/dynamic";

const UniverseCanvas = dynamic(
  () =>
    import("@/components/canvas/UniverseCanvas").then((m) => m.UniverseCanvas),
  { ssr: false }
);

export function ExperienceShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0">
        <UniverseCanvas />
      </div>
      <div
        className="experience-vignette pointer-events-none fixed inset-0 z-[1]"
        style={{ background: "var(--universe-vignette)" }}
      />
      <div className="experience-grain pointer-events-none fixed inset-0 z-[1] opacity-[0.035]" />
      <div className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-black/30 via-transparent to-black/80" />
      <div className="relative z-10">{children}</div>
    </>
  );
}