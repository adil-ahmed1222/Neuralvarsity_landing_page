"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/context/ExperienceContext";
import { useUniverseOpacity } from "../utils/useUniverseOpacity";

const gridVertexShader = /* glsl */ `
  varying float vDist;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    vDist = length(position.xz);
  }
`;

const gridFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uScroll;
  varying float vDist;

  void main() {
    float fade = 1.0 - smoothstep(8.0, 22.0, vDist);
    float pulse = 0.6 + 0.4 * sin(uTime * 0.5 + vDist * 0.3);
    vec3 col = vec3(0.2, 0.5, 1.0);
    float alpha = fade * pulse * 0.25 * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

function createNodes(count: number) {
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const span = 14;
  const step = span / Math.cbrt(count);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * span;
    positions[i3 + 1] = (Math.random() - 0.5) * 4;
    positions[i3 + 2] = (Math.random() - 0.5) * span;
    scales[i] = Math.random();
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
  return geo;
}

const nodeVertexShader = /* glsl */ `
  attribute float aScale;
  uniform float uTime;
  varying float vA;
  void main() {
    vec3 pos = position;
    pos.y += sin(uTime + position.x * 0.5 + position.z * 0.5) * 0.15;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.0 + aScale * 3.0) * (80.0 / -mv.z);
    vA = aScale;
  }
`;

const nodeFragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float glow = 1.0 - smoothstep(0.0, 0.5, d);
    gl_FragColor = vec4(0.4, 0.7, 1.0, glow * vA * uOpacity);
  }
`;

type Props = { weight: number; isMobile?: boolean };

export function GridUniverse({ weight, isMobile }: Props) {
  const groupRef = useUniverseOpacity(weight);
  const gridMatRef = useRef<THREE.ShaderMaterial>(null);
  const nodeMatRef = useRef<THREE.ShaderMaterial>(null);
  const { scroll, ready, intensity } = useExperience();

  const nodeGeo = useMemo(
    () => createNodes(isMobile ? 800 : 2500),
    [isMobile]
  );

  const gridUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 1 },
      uScroll: { value: 0 },
    }),
    []
  );

  const nodeUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 1 },
    }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (gridMatRef.current) {
      gridMatRef.current.uniforms.uTime.value = t;
      gridMatRef.current.uniforms.uScroll.value = scroll;
      gridMatRef.current.uniforms.uOpacity.value = weight;
    }
    if (nodeMatRef.current) {
      nodeMatRef.current.uniforms.uTime.value = t;
      nodeMatRef.current.uniforms.uOpacity.value =
        weight * (ready ? intensity : 0.6);
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.015;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
        <planeGeometry args={[40, 40, 80, 80]} />
        <shaderMaterial
          ref={gridMatRef}
          vertexShader={gridVertexShader}
          fragmentShader={gridFragmentShader}
          uniforms={gridUniforms}
          transparent
          wireframe
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <points geometry={nodeGeo}>
        <shaderMaterial
          ref={nodeMatRef}
          vertexShader={nodeVertexShader}
          fragmentShader={nodeFragmentShader}
          uniforms={nodeUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
