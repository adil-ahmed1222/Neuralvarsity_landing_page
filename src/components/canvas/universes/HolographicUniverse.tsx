"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useExperience } from "@/context/ExperienceContext";
import { useUniverseOpacity } from "../utils/useUniverseOpacity";

const RIBBON_COUNT = 14;
const POINTS_PER_RIBBON = 120;

type Props = { weight: number };

export function HolographicUniverse({ weight }: Props) {
  const groupRef = useUniverseOpacity(weight);
  const linesRef = useRef<THREE.Line[]>([]);
  const { scroll, mouse, ready, intensity } = useExperience();

  const lines = useMemo(() => {
    const result: THREE.Line[] = [];
    for (let r = 0; r < RIBBON_COUNT; r++) {
      const positions = new Float32Array(POINTS_PER_RIBBON * 3);
      const phase = (r / RIBBON_COUNT) * Math.PI * 2;
      for (let i = 0; i < POINTS_PER_RIBBON; i++) {
        const t = i / POINTS_PER_RIBBON;
        positions[i * 3] = (t - 0.5) * 12;
        positions[i * 3 + 1] = Math.sin(t * 8 + phase) * 1.5;
        positions[i * 3 + 2] = Math.cos(t * 6 + phase) * 0.8 - 1;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.LineBasicMaterial({
        color: r % 2 === 0 ? "#a78bfa" : "#22d3ee",
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
      });
      result.push(new THREE.Line(geo, mat));
    }
    linesRef.current = result;
    return result;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    linesRef.current.forEach((line, i) => {
      const pos = line.geometry.attributes.position as THREE.BufferAttribute;
      const phase = (i / RIBBON_COUNT) * Math.PI * 2;
      for (let j = 0; j < POINTS_PER_RIBBON; j++) {
        const u = j / POINTS_PER_RIBBON;
        pos.setY(
          j,
          Math.sin(u * 8 + phase + t * 0.5) * 1.8 +
            Math.sin(t * 0.3 + u * 3) * 0.4
        );
        pos.setZ(
          j,
          Math.cos(u * 6 + phase + t * 0.35) * 0.9 - 1 + mouse.y * 0.3
        );
      }
      pos.needsUpdate = true;
      const mat = line.material as THREE.LineBasicMaterial;
      mat.opacity = 0.35 * weight * (ready ? intensity : 0.5);
    });
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.02 + scroll * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      <group position={[0, 0.5, 0]}>
        {lines.map((line, i) => (
          <primitive key={i} object={line} />
        ))}
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]}>
        <planeGeometry args={[30, 30]} />
        <MeshReflectorMaterial
          blur={[512, 512]}
          resolution={512}
          mixBlur={1}
          mixStrength={1.5 * weight * (ready ? intensity : 0.5)}
          roughness={0.85}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#0a0618"
          metalness={0.6}
          mirror={0.4}
        />
      </mesh>
      <pointLight position={[-4, 3, 2]} intensity={1.5 * weight} color="#8b5cf6" />
      <pointLight position={[4, -1, 3]} intensity={1 * weight} color="#06b6d4" />
    </group>
  );
}
