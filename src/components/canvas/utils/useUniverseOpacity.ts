"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function useUniverseOpacity(weight: number) {
  const groupRef = useRef<THREE.Group>(null);
  const opacityRef = useRef(weight);

  opacityRef.current = weight;

  useFrame(() => {
    const g = groupRef.current;
    if (!g) return;
    const w = opacityRef.current;
    g.visible = w > 0.015;
    g.traverse((obj) => {
      const mat = (obj as THREE.Mesh | THREE.Points).material;
      if (!mat) return;
      const materials = Array.isArray(mat) ? mat : [mat];
      materials.forEach((m) => {
        const shader = m as THREE.ShaderMaterial;
        if (shader.uniforms?.uOpacity) {
          shader.uniforms.uOpacity.value = w;
        }
        m.transparent = true;
        if ("opacity" in m) {
          (m as THREE.Material & { opacity: number }).opacity = Math.min(
            1,
            w * 1.2
          );
        }
      });
    });
  });

  return groupRef;
}
