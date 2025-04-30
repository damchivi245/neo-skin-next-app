"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  OrbitControls,
  Bounds,
} from "@react-three/drei";
import IPhone15Model from "../Models3D/iPhone15";
import Laptop from "../Models3D/Laptop";
import { ModelType } from "@/app/(main)/(pages)/products/custom-product/page";

type Props = {
  backPhoneTextureURL: string;
  selectedModel: ModelType;
};

export function Interactive({ backPhoneTextureURL, selectedModel }: Props) {
  return (
    <div className="relative items-center justify-center w-full h-96 md:h-screen ">
      <Canvas camera={{ position: [0, 2, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <Suspense fallback={null}>
          <Scene
            selectedModel={selectedModel}
            backPhoneTextureURL={backPhoneTextureURL}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

function Scene({ backPhoneTextureURL, selectedModel }: Props) {
  return (
    <Bounds fit clip observe margin={1}>
      <OrbitControls makeDefault />
      <Environment background={false} preset="forest" />

      {selectedModel === "iphone" && (
        <IPhone15Model
          backPhoneTextureURL={backPhoneTextureURL}
          backPhoneTextureURLs={[backPhoneTextureURL]}
        />
      )}
      {selectedModel === "macbook" && (
        <Laptop
          backPhoneTextureURL={backPhoneTextureURL}
          backPhoneTextureURLs={[backPhoneTextureURL]}
        />
      )}
      {/* {selectedModel === "controller" && <ControllerModel />} */}

      {/* 
       
      /> */}
      <ContactShadows opacity={0.6} position={[0, -0.08, 0]} />
    </Bounds>
  );
}
