"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/context/ExperienceContext";
import { useUniverseOpacity } from "../utils/useUniverseOpacity";
import {
  galaxyFragmentShader,
  galaxyVertexShader,
} from "../shaders/galaxyShader";

const COUNT_MAIN = 38000;
const COUNT_DUST = 12000;
const COUNT_MOBILE_MAIN = 14000;
const COUNT_MOBILE_DUST = 5000;

function buildGalaxy(count: number, spread = 1) {
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);
  const colors = new Float32Array(count * 3);

  const c1 = new THREE.Color("#93c5fd");
  const c2 = new THREE.Color("#3b82f6");
  const c3 = new THREE.Color("#c084fc");
  const c4 = new THREE.Color("#e879f9");

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const radius = (Math.random() * 7 + 0.1) * spread;
    const spin = radius * 2.4;
    const branch = (i % 5) * ((Math.PI * 2) / 5);
    const rnd = Math.pow(Math.random(), 3) * spread;

    positions[i3] =
      Math.cos(branch + spin) * radius + (Math.random() - 0.5) * rnd;
    positions[i3 + 1] = (Math.random() - 0.5) * rnd * 2.4;
    positions[i3 + 2] =
      Math.sin(branch + spin) * radius + (Math.random() - 0.5) * rnd;

    scales[i] = Math.random() * 0.95 + 0.05;
    phases[i] = Math.random();

    const t = radius / 7.5;
    const mixed = c1.clone();
    if (t < 0.3) mixed.lerp(c2, t / 0.3);
    else if (t < 0.6) mixed.lerp(c3, (t - 0.3) / 0.3);
    else mixed.lerp(c4, (t - 0.6) / 0.4);

    colors[i3] = mixed.r;
    colors[i3 + 1] = mixed.g;
    colors[i3 + 2] = mixed.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  return geo;
}

type Props = { weight: number; isMobile?: boolean };

function ParticleCloud({
  geometry,
  sizeMul,
}: {
  geometry: THREE.BufferGeometry;
  sizeMul: number;
}) {
  const ref = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { scroll, mouse, intensity, ready } = useExperience();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uIntensity: { value: 1 },
    }),
    []
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uScroll.value = scroll;
    matRef.current.uniforms.uMouse.value.set(mouse.x, mouse.y);
    matRef.current.uniforms.uIntensity.value =
      (ready ? intensity : 0.35) * sizeMul;
    if (ref.current) {
      ref.current.rotation.y =
        state.clock.elapsedTime * 0.02 + scroll * 1.2;
    }
  });

  return (
    <points ref={ref} geometry={geometry}>
      <shaderMaterial
        ref={matRef}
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

export function GalaxyUniverse({ weight, isMobile }: Props) {
  const groupRef = useUniverseOpacity(weight);

  const mainGeo = useMemo(
    () => buildGalaxy(isMobile ? COUNT_MOBILE_MAIN : COUNT_MAIN),
    [isMobile]
  );
  const dustGeo = useMemo(
    () => buildGalaxy(isMobile ? COUNT_MOBILE_DUST : COUNT_DUST, 1.4),
    [isMobile]
  );

  return (
    <group ref={groupRef} position={[isMobile ? 0.2 : 1.5, 0, 0]}>
      <ParticleCloud geometry={mainGeo} sizeMul={1} />
      <ParticleCloud geometry={dustGeo} sizeMul={0.7} />
    </group>
  );
}
