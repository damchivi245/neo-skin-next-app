import * as THREE from "three";
import React, { JSX } from "react";
import { useGLTF } from "@react-three/drei";
import { GLTF } from "three-stdlib";

type GLTFResult = GLTF & {
  nodes: {
    Joystick2Base1_Back_Baseq_0: THREE.Mesh;
    Joystick2Base1_Front_Base_0: THREE.Mesh;
    Joystick2Base1_Thumb_Top_0: THREE.Mesh;
    Joystick2Base1_Gold_Plates_Below_0: THREE.Mesh;
    Joystick2Ref_Charger_stick1_Port_0: THREE.Mesh;
    Joystick2Front_Panel_Box1_Emmissive_0: THREE.Mesh;
    polySurface115_Transparent_0: THREE.Mesh;
    Joystick2Side_Buttons1_SPCB_0: THREE.Mesh;
    pCube2_FBCB_0: THREE.Mesh;
    polySurface113_Buttons_0: THREE.Mesh;
    Joystick2Front_Panel1_Front_Panel_0: THREE.Mesh;
    pSphere8_Default_Material_0: THREE.Mesh;
    Joystick2Top_Trigeers1_Trigger_Buttons_0: THREE.Mesh;
    polySurface114_Side_Panels_0: THREE.Mesh;
    PS_logoJoystick3_Logo_0: THREE.Mesh;
  };
  materials: {
    Back_Baseq: THREE.MeshStandardMaterial;
    Front_Base: THREE.MeshPhysicalMaterial;
    Thumb_Top: THREE.MeshStandardMaterial;
    Gold_Plates_Below: THREE.MeshStandardMaterial;
    Port: THREE.MeshStandardMaterial;
    Emmissive: THREE.MeshPhysicalMaterial;
    Transparent: THREE.MeshStandardMaterial;
    SPCB: THREE.MeshStandardMaterial;
    FBCB: THREE.MeshStandardMaterial;
    Buttons: THREE.MeshStandardMaterial;
    Front_Panel: THREE.MeshStandardMaterial;
    Default_Material: THREE.MeshStandardMaterial;
    Trigger_Buttons: THREE.MeshStandardMaterial;
    Side_Panels: THREE.MeshStandardMaterial;
    Logo: THREE.MeshStandardMaterial;
  };
};

export function DualStock5(props: JSX.IntrinsicElements["group"]) {
  const { nodes, materials } = useGLTF(
    "/models/DualStock5/scene.gltf"
  ) as unknown as GLTFResult;
  return (
    <group {...props} dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group
            name="LowPoly_Joystick8fbx"
            rotation={[Math.PI / 2, 0, 0]}
            scale={0.01}
          >
            <group name="RootNode">
              <group name="Low_Poly_Joystick">
                <group name="Joystick2Base1">
                  <mesh
                    name="Joystick2Base1_Back_Baseq_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Joystick2Base1_Back_Baseq_0.geometry}
                    material={materials.Back_Baseq}
                  />
                  <mesh
                    name="Joystick2Base1_Front_Base_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Joystick2Base1_Front_Base_0.geometry}
                    material={materials.Front_Base}
                  />
                  <mesh
                    name="Joystick2Base1_Thumb_Top_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Joystick2Base1_Thumb_Top_0.geometry}
                    material={materials.Thumb_Top}
                  />
                  <mesh
                    name="Joystick2Base1_Gold_Plates_Below_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Joystick2Base1_Gold_Plates_Below_0.geometry}
                    material={materials.Gold_Plates_Below}
                  />
                </group>
                <group name="Joystick2Ref_Charger_stick1">
                  <mesh
                    name="Joystick2Ref_Charger_stick1_Port_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Joystick2Ref_Charger_stick1_Port_0.geometry}
                    material={materials.Port}
                  />
                </group>
                <group name="Joystick2Front_Panel_Box1">
                  <mesh
                    name="Joystick2Front_Panel_Box1_Emmissive_0"
                    castShadow
                    receiveShadow
                    geometry={
                      nodes.Joystick2Front_Panel_Box1_Emmissive_0.geometry
                    }
                    material={materials.Emmissive}
                  />
                </group>
                <group name="polySurface115">
                  <mesh
                    name="polySurface115_Transparent_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface115_Transparent_0.geometry}
                    material={materials.Transparent}
                  />
                </group>
                <group name="Joystick2Side_Buttons1">
                  <mesh
                    name="Joystick2Side_Buttons1_SPCB_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Joystick2Side_Buttons1_SPCB_0.geometry}
                    material={materials.SPCB}
                  />
                </group>
                <group name="pCube2">
                  <mesh
                    name="pCube2_FBCB_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube2_FBCB_0.geometry}
                    material={materials.FBCB}
                  />
                </group>
                <group name="polySurface113">
                  <mesh
                    name="polySurface113_Buttons_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface113_Buttons_0.geometry}
                    material={materials.Buttons}
                  />
                </group>
                <group name="Joystick2Front_Panel1">
                  <mesh
                    name="Joystick2Front_Panel1_Front_Panel_0"
                    castShadow
                    receiveShadow
                    geometry={
                      nodes.Joystick2Front_Panel1_Front_Panel_0.geometry
                    }
                    material={materials.Front_Panel}
                  />
                </group>
                <group name="pSphere8">
                  <mesh
                    name="pSphere8_Default_Material_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere8_Default_Material_0.geometry}
                    material={materials.Default_Material}
                  />
                </group>
                <group name="Joystick2Top_Trigeers1">
                  <mesh
                    name="Joystick2Top_Trigeers1_Trigger_Buttons_0"
                    castShadow
                    receiveShadow
                    geometry={
                      nodes.Joystick2Top_Trigeers1_Trigger_Buttons_0.geometry
                    }
                    material={materials.Trigger_Buttons}
                  />
                </group>
                <group name="polySurface114">
                  <mesh
                    name="polySurface114_Side_Panels_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface114_Side_Panels_0.geometry}
                    material={materials.Side_Panels}
                  />
                </group>
                <group name="PS_logoJoystick3">
                  <mesh
                    name="PS_logoJoystick3_Logo_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.PS_logoJoystick3_Logo_0.geometry}
                    material={materials.Logo}
                  />
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

useGLTF.preload("/models/DualStock5/scene.gltf");
