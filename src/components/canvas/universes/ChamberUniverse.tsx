"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/context/ExperienceContext";
import { useUniverseOpacity } from "../utils/useUniverseOpacity";

type Props = { weight: number; isMobile?: boolean };

export function ChamberUniverse({ weight, isMobile }: Props) {
  const groupRef = useUniverseOpacity(weight);
  const ringsRef = useRef<THREE.Group>(null);
  const { scroll, mouse, ready, intensity } = useExperience();

  const particles = useMemo(() => {
    const count = isMobile ? 2000 : 6000;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 16;
      positions[i3 + 1] = (Math.random() - 0.5) * 8;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [isMobile]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ringsRef.current) {
      ringsRef.current.rotation.z = t * 0.05;
      ringsRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = mouse.x * 0.08 + scroll * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={ringsRef}>
        {[3.5, 4.2, 5].map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2 + i * 0.15, 0, 0]}>
            <torusGeometry args={[r, 0.02, 16, 100]} />
            <meshBasicMaterial
              color={i === 1 ? "#3b82f6" : "#8b5cf6"}
              transparent
              opacity={0.15 * weight}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>
      <points geometry={particles}>
        <pointsMaterial
          size={0.04}
          color="#60a5fa"
          transparent
          opacity={0.4 * weight * (ready ? intensity : 0.5)}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
      <mesh position={[0, 0, -3]}>
        <planeGeometry args={[20, 12]} />
        <meshBasicMaterial
          color="#1e3a8a"
          transparent
          opacity={0.08 * weight}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <pointLight position={[0, 2, 3]} intensity={1.2 * weight} color="#6366f1" />
      <ambientLight intensity={0.08 * weight} color="#312e81" />
    </group>
  );
}
