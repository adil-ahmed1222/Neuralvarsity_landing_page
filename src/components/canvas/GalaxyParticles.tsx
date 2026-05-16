"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/context/ExperienceContext";
import {
  galaxyFragmentShader,
  galaxyVertexShader,
} from "./shaders/galaxyShader";

const COUNT_DESKTOP = 32000;
const COUNT_DUST_DESKTOP = 8000;
const COUNT_MOBILE = 12000;
const COUNT_DUST_MOBILE = 3000;

function createGalaxy(count: number, spread = 1) {
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);
  const colors = new Float32Array(count * 3);

  const colorCore = new THREE.Color("#93c5fd");
  const colorMid = new THREE.Color("#3b82f6");
  const colorOuter = new THREE.Color("#c084fc");
  const colorAccent = new THREE.Color("#e879f9");

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const radius = (Math.random() * 6.5 + 0.05) * spread;
    const spin = radius * 2.2;
    const branch = (i % 5) * ((Math.PI * 2) / 5);
    const rnd = Math.pow(Math.random(), 3) * spread;

    positions[i3] =
      Math.cos(branch + spin) * radius + (Math.random() - 0.5) * rnd;
    positions[i3 + 1] = (Math.random() - 0.5) * rnd * 2.2;
    positions[i3 + 2] =
      Math.sin(branch + spin) * radius + (Math.random() - 0.5) * rnd;

    scales[i] = Math.random() * 0.9 + 0.1;
    phases[i] = Math.random();

    const t = radius / 7;
    const mixed = colorCore.clone();
    if (t < 0.25) mixed.lerp(colorMid, t / 0.25);
    else if (t < 0.55) mixed.lerp(colorOuter, (t - 0.25) / 0.3);
    else mixed.lerp(colorAccent, (t - 0.55) / 0.45);

    colors[i3] = mixed.r;
    colors[i3 + 1] = mixed.g;
    colors[i3 + 2] = mixed.b;
  }

  return { positions, scales, phases, colors };
}

function buildGeometry(galaxy: ReturnType<typeof createGalaxy>) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    "position",
    new THREE.BufferAttribute(galaxy.positions, 3)
  );
  geo.setAttribute("aScale", new THREE.BufferAttribute(galaxy.scales, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(galaxy.phases, 1));
  geo.setAttribute("aColor", new THREE.BufferAttribute(galaxy.colors, 3));
  return geo;
}

type ParticleLayerProps = {
  geometry: THREE.BufferGeometry;
  sizeMul?: number;
};

function ParticleLayer({ geometry, sizeMul = 1 }: ParticleLayerProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { scroll, mouse, intensity, ready } = useExperience();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uIntensity: { value: 1 },
    }),
    []
  );

  useFrame((state) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    materialRef.current.uniforms.uScroll.value = scroll;
    materialRef.current.uniforms.uMouse.value.set(mouse.x, mouse.y);
    materialRef.current.uniforms.uIntensity.value =
      (ready ? intensity : 0.35) * sizeMul;

    if (pointsRef.current) {
      pointsRef.current.rotation.y =
        state.clock.elapsedTime * 0.018 + scroll * 1.1;
      pointsRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.1) * 0.05 + scroll * 0.35;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={galaxyVertexShader}
        fragmentShader={galaxyFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

type GalaxyParticlesProps = {
  isMobile?: boolean;
};

export function GalaxyParticles({ isMobile = false }: GalaxyParticlesProps) {
  const mainCount = isMobile ? COUNT_MOBILE : COUNT_DESKTOP;
  const dustCount = isMobile ? COUNT_DUST_MOBILE : COUNT_DUST_DESKTOP;

  const mainGalaxy = useMemo(() => createGalaxy(mainCount, 1), [mainCount]);
  const dustGalaxy = useMemo(
    () => createGalaxy(dustCount, 1.35),
    [dustCount]
  );

  const mainGeo = useMemo(() => buildGeometry(mainGalaxy), [mainGalaxy]);
  const dustGeo = useMemo(() => buildGeometry(dustGalaxy), [dustGalaxy]);

  return (
    <group position={[isMobile ? 0.3 : 1.6, 0, 0]} scale={isMobile ? 0.75 : 1}>
      <ParticleLayer geometry={mainGeo} sizeMul={1} />
      <ParticleLayer geometry={dustGeo} sizeMul={0.65} />
    </group>
  );
}
