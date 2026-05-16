"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/context/ExperienceContext";
import {
  nebulaFragmentShader,
  nebulaVertexShader,
} from "./shaders/galaxyShader";

export function NebulaField() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { scroll, mouse, intensity, ready } = useExperience();

  const uniforms = useRef({
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uIntensity: { value: 1 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  }).current;

  useFrame((state) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    materialRef.current.uniforms.uScroll.value = scroll;
    materialRef.current.uniforms.uMouse.value.set(mouse.x, mouse.y);
    materialRef.current.uniforms.uIntensity.value = ready ? intensity : 0.4;

    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.015 + scroll * 0.2;
      meshRef.current.position.x = 2 + scroll * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={[2, 0, -4]} scale={[14, 14, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={nebulaVertexShader}
        fragmentShader={nebulaFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
