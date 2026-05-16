"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/context/ExperienceContext";
import { useUniverseOpacity } from "../utils/useUniverseOpacity";
import {
  sphereFragmentShader,
  sphereVertexShader,
  sparkFragmentShader,
  sparkVertexShader,
} from "../shaders/sphereShader";

function createVolumeParticles(count: number, radius: number, inside: boolean) {
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);
  const colors = new Float32Array(count * 3);

  const inner = new THREE.Color("#ff6b4a");
  const outer = new THREE.Color("#ffd4a8");
  const spark = new THREE.Color("#fff8e7");

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const r = inside
      ? Math.cbrt(Math.random()) * radius
      : radius + Math.random() * 1.8;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = r * Math.cos(phi);

    scales[i] = inside ? Math.random() * 0.6 + 0.2 : Math.random() * 1.2 + 0.3;
    phases[i] = Math.random();

    const c = inside ? inner.clone().lerp(outer, Math.random()) : spark;
    colors[i3] = c.r;
    colors[i3 + 1] = c.g;
    colors[i3 + 2] = c.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  return geo;
}

type Props = { weight: number; isMobile?: boolean };

export function SphereUniverse({ weight, isMobile }: Props) {
  const groupRef = useUniverseOpacity(weight);
  const shellRef = useRef<THREE.Mesh>(null);
  const shellMatRef = useRef<THREE.ShaderMaterial>(null);
  const innerMatRef = useRef<THREE.ShaderMaterial>(null);
  const sparkMatRef = useRef<THREE.ShaderMaterial>(null);
  const { scroll, mouse, intensity, ready } = useExperience();

  const innerGeo = useMemo(
    () => createVolumeParticles(isMobile ? 6000 : 18000, 2.2, true),
    [isMobile]
  );
  const sparkGeo = useMemo(
    () => createVolumeParticles(isMobile ? 3000 : 8000, 2.4, false),
    [isMobile]
  );

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uIntensity: { value: 1 },
      uOpacity: { value: 1 },
    }),
    []
  );

  const shellUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 1 },
      uIntensity: { value: 1 },
    }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const int = ready ? intensity : 0.5;

    if (shellRef.current) {
      shellRef.current.rotation.y = t * 0.06;
      shellRef.current.position.y = Math.sin(t * 0.4) * 0.15;
      shellRef.current.scale.setScalar(1 + Math.sin(t * 0.5) * 0.03);
    }
    if (shellMatRef.current) {
      shellMatRef.current.uniforms.uTime.value = t;
      shellMatRef.current.uniforms.uIntensity.value = int;
      shellMatRef.current.uniforms.uOpacity.value = weight;
    }
    if (innerMatRef.current) {
      innerMatRef.current.uniforms.uTime.value = t;
      innerMatRef.current.uniforms.uScroll.value = scroll;
      innerMatRef.current.uniforms.uMouse.value.set(mouse.x, mouse.y);
      innerMatRef.current.uniforms.uIntensity.value = int;
      innerMatRef.current.uniforms.uOpacity.value = weight;
    }
    if (sparkMatRef.current) {
      sparkMatRef.current.uniforms.uTime.value = t;
      sparkMatRef.current.uniforms.uScroll.value = scroll;
      sparkMatRef.current.uniforms.uMouse.value.set(mouse.x, mouse.y);
      sparkMatRef.current.uniforms.uIntensity.value = int;
      sparkMatRef.current.uniforms.uOpacity.value = weight;
    }
  });

  return (
    <group ref={groupRef} position={[1.2, 0, 0]}>
      <mesh ref={shellRef}>
        <sphereGeometry args={[2.35, 64, 64]} />
        <shaderMaterial
          ref={shellMatRef}
          vertexShader={sphereVertexShader}
          fragmentShader={sphereFragmentShader}
          uniforms={shellUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
      <points geometry={innerGeo}>
        <shaderMaterial
          ref={innerMatRef}
          vertexShader={sparkVertexShader}
          fragmentShader={sparkFragmentShader}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points geometry={sparkGeo}>
        <shaderMaterial
          ref={sparkMatRef}
          vertexShader={sparkVertexShader}
          fragmentShader={sparkFragmentShader}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <pointLight position={[3, 2, 4]} intensity={2 * weight} color="#ffb088" />
      <ambientLight intensity={0.15 * weight} color="#ffcba4" />
    </group>
  );
}
