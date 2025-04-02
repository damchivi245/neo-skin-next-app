"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { Laptop } from "../Models3D/Laptop";

export function InteractiveLaptop() {
  return (
    <div className="absolute inset-0 z-10 items-center justify-center">
      <Canvas
        className="min-h-[60rem] w-full"
        camera={{ fov: 50, position: [1.5, 1, 1.4] }}
      >
        <ambientLight intensity={0.5} />
        <Suspense>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}

function Scene() {
  return (
    <group>
      <OrbitControls />
      <Environment background={false} preset="forest" />
      <Laptop />
      <ContactShadows opacity={0.6} position={[0, -0.08, 0]} />
    </group>
  );
}
