"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/context/ExperienceContext";

const PRESETS = [
  { pos: [0, 0, 7.2], look: [1.5, 0, 0], fov: 52 },
  { pos: [0.8, 0.1, 5.6], look: [2.2, 0, 0], fov: 48 },
  { pos: [0, 0.4, 6.8], look: [0.5, 0, -0.5], fov: 54 },
  { pos: [0, 1.2, 8.5], look: [0, -0.3, 0], fov: 58 },
  { pos: [0, 0.2, 6.2], look: [0, 0, 0], fov: 50 },
];

export function CameraRig() {
  const { scroll, mouse, intensity, ready, universeWeights } = useExperience();
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());
  const lookAt = useRef(new THREE.Vector3());

  useFrame(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;

    const pos = new THREE.Vector3();
    const look = new THREE.Vector3();
    let fov = 52;

    PRESETS.forEach((p, i) => {
      const w = universeWeights[i] ?? 0;
      pos.x += p.pos[0] * w;
      pos.y += p.pos[1] * w;
      pos.z += p.pos[2] * w;
      look.x += p.look[0] * w;
      look.y += p.look[1] * w;
      look.z += p.look[2] * w;
      fov += p.fov * w;
    });

    const boost = ready ? intensity : 0.5;
    pos.x += mouse.x * 0.35;
    pos.y += mouse.y * 0.25;
    pos.z -= scroll * 1.5;
    pos.z -= boost * 0.25;

    targetPos.current.copy(pos);
    targetLook.current.copy(look);
    lookAt.current.copy(look);

    camera.position.lerp(targetPos.current, 0.04);
    camera.lookAt(lookAt.current);
    camera.fov = THREE.MathUtils.lerp(camera.fov, fov, 0.03);
    camera.updateProjectionMatrix();
  });

  return null;
}
