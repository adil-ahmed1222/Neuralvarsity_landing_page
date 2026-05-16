"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/context/ExperienceContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { UNIVERSES } from "@/lib/universes";
import { GalaxyUniverse } from "./universes/GalaxyUniverse";
import { SphereUniverse } from "./universes/SphereUniverse";
import { HolographicUniverse } from "./universes/HolographicUniverse";
import { GridUniverse } from "./universes/GridUniverse";
import { ChamberUniverse } from "./universes/ChamberUniverse";
import { CameraRig } from "./CameraRig";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";

function SceneFog() {
  const { universeIndex } = useExperience();
  const { scene } = useThree();
  const config = UNIVERSES[universeIndex];

  useEffect(() => {
    const fog = new THREE.Fog(config.fog[0], config.fog[1], config.fog[2]);
    scene.fog = fog;
    return () => {
      scene.fog = null;
    };
  }, [scene, config]);

  return null;
}

export function UniverseOrchestrator() {
  const { universeWeights, ready, intensity } = useExperience();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const bloomStrength = ready ? 0.85 + intensity * 0.45 : 0.35;

  return (
    <>
      <color attach="background" args={["#000000"]} />
      <SceneFog />
      <GalaxyUniverse weight={universeWeights[0]} isMobile={isMobile} />
      <SphereUniverse weight={universeWeights[1]} isMobile={isMobile} />
      <HolographicUniverse weight={universeWeights[2]} />
      <GridUniverse weight={universeWeights[3]} isMobile={isMobile} />
      <ChamberUniverse weight={universeWeights[4]} isMobile={isMobile} />
      <CameraRig />
      <EffectComposer multisampling={0}>
        <Bloom
          intensity={bloomStrength}
          luminanceThreshold={0.12}
          luminanceSmoothing={0.85}
          blendFunction={BlendFunction.ADD}
        />
        <Vignette eskil={false} offset={0.2} darkness={0.88} />
      </EffectComposer>
    </>
  );
}
