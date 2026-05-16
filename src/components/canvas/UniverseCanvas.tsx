"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { UniverseOrchestrator } from "./UniverseOrchestrator";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function UniverseCanvas() {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0, 0, 7.2], fov: 52, near: 0.1, far: 100 }}
      dpr={isMobile ? [1, 1] : [1, 1.75]}
      gl={{
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
      }}
      performance={{ min: 0.5 }}
    >
      <Suspense fallback={null}>
        <UniverseOrchestrator />
      </Suspense>
    </Canvas>
  );
}
