"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { GalaxyParticles } from "./GalaxyParticles";
import { NebulaField } from "./NebulaField";
import { CameraRig } from "./CameraRig";
import { useMediaQuery } from "@/hooks/useMediaQuery";

function Scene() {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <>
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#000000", 6, 32]} />
      <NebulaField />
      <GalaxyParticles isMobile={isMobile} />
      <CameraRig />
    </>
  );
}

export function ParticleGalaxy() {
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
        <Scene />
      </Suspense>
    </Canvas>
  );
}
