"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function createPlexusGeometry(radius: number, count: number) {
  const vertices: THREE.Vector3[] = [];
  for (let i = 0; i < count; i++) {
    const v = new THREE.Vector3()
      .randomDirection()
      .multiplyScalar(radius * (0.72 + Math.random() * 0.28));
    vertices.push(v);
  }

  const positions: number[] = [];
  const maxDist = radius * 0.62;
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      if (vertices[i].distanceTo(vertices[j]) < maxDist) {
        positions.push(
          vertices[i].x,
          vertices[i].y,
          vertices[i].z,
          vertices[j].x,
          vertices[j].y,
          vertices[j].z
        );
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  return geo;
}

function createCoreParticles(count: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = Math.cbrt(Math.random()) * 0.55;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geo;
}

function createAmbientParticles(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = radius * (0.35 + Math.random() * 0.65);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geo;
}

function PlexusOrb() {
  const groupRef = useRef<THREE.Group>(null);
  const plexusRef = useRef<THREE.LineSegments>(null);
  const innerPlexusRef = useRef<THREE.LineSegments>(null);

  const plexusGeo = useMemo(() => createPlexusGeometry(1.75, 42), []);
  const innerPlexusGeo = useMemo(() => createPlexusGeometry(1.15, 28), []);
  const coreGeo = useMemo(() => createCoreParticles(420), []);
  const ambientGeo = useMemo(() => createAmbientParticles(180, 1.8), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!groupRef.current) return;
    groupRef.current.rotation.y = t * 0.22;
    groupRef.current.rotation.x = Math.sin(t * 0.18) * 0.12;
    if (plexusRef.current) plexusRef.current.rotation.y = -t * 0.08;
    if (innerPlexusRef.current) innerPlexusRef.current.rotation.y = t * 0.12;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[1.92, 64, 64]} />
        <MeshTransmissionMaterial
          color="#e4dcff"
          transmission={0.92}
          thickness={0.65}
          roughness={0.08}
          ior={1.15}
          chromaticAberration={0.04}
          anisotropy={0.2}
          transparent
          opacity={0.42}
        />
      </mesh>

      <lineSegments ref={plexusRef} geometry={plexusGeo}>
        <lineBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      <lineSegments ref={innerPlexusRef} geometry={innerPlexusGeo}>
        <lineBasicMaterial
          color="#f0ecff"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      <points geometry={coreGeo}>
        <pointsMaterial
          size={0.035}
          color="#ffffff"
          transparent
          opacity={0.95}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <points geometry={ambientGeo}>
        <pointsMaterial
          size={0.022}
          color="#ff6b9d"
          transparent
          opacity={0.65}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <pointLight position={[3, 2, 4]} intensity={2.2} color="#c4b5fd" />
      <pointLight position={[-3, -1, 2]} intensity={1.4} color="#93c5fd" />
    </group>
  );
}

export function FooterPlexusOrbCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.35} color="#a78bfa" />
      <PlexusOrb />
    </Canvas>
  );
}
