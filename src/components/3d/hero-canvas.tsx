"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import { HeroScene } from "@/components/3d/hero-scene";

export default function HeroCanvas() {
  return (
    <Canvas
      className="h-full w-full touch-none"
      dpr={[1, 1.65]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0, 0, 9], fov: 50, near: 0.1, far: 40 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>
    </Canvas>
  );
}
