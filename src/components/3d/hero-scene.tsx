"use client";

import { PointMaterial, Points } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { useHeroPointerStore } from "@/store/hero-pointer";

const COUNT = 1100;

function buildSphereCloud(): Float32Array {
  const p = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const r = 2.8 + Math.random() * 5.5;
    const u = Math.random();
    const v = Math.random();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const sinPhi = Math.sin(phi);
    p[i * 3] = r * sinPhi * Math.cos(theta);
    p[i * 3 + 1] = r * sinPhi * Math.sin(theta);
    p[i * 3 + 2] = r * Math.cos(phi);
  }
  return p;
}

export function HeroScene() {
  const group = useRef<THREE.Group>(null);
  const positions = useMemo(() => buildSphereCloud(), []);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const { nx, ny } = useHeroPointerStore.getState();
    g.rotation.y += delta * 0.028;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, ny * 0.12, 0.06);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, nx * 0.06, 0.06);
  });

  return (
    <group ref={group}>
      <Points positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#08f7a3"
          size={0.042}
          sizeAttenuation
          depthWrite={false}
          opacity={0.88}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}
