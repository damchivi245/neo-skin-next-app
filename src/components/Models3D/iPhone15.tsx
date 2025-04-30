import * as THREE from "three";
import React, { useMemo } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import { GLTF } from "three-stdlib";

export type customProps = {
  backPhoneTextureURL: string;
  backPhoneTextureURLs: string[];
};
type GLTFResult = GLTF & {
  nodes: {
    Object_5: THREE.Mesh;
    Object_7: THREE.Mesh;
    Object_9: THREE.Mesh;
    Object_11: THREE.Mesh;
    Object_14: THREE.Mesh;
    Object_16: THREE.Mesh;
    Object_18: THREE.Mesh;
    Object_20: THREE.Mesh;
    Object_22: THREE.Mesh;
    Object_24: THREE.Mesh;
    Object_27: THREE.Mesh;
    Object_29: THREE.Mesh;
    Object_31: THREE.Mesh;
    Object_33: THREE.Mesh;
    Object_35: THREE.Mesh;
    Object_37: THREE.Mesh;
    Object_39: THREE.Mesh;
    Object_40: THREE.Mesh;
    Object_41: THREE.Mesh;
    Object_44: THREE.Mesh;
    Object_46: THREE.Mesh;
    Object_48: THREE.Mesh;
    Object_50: THREE.Mesh;
    Object_52: THREE.Mesh;
    Object_54: THREE.Mesh;
    Object_56: THREE.Mesh;
    Object_58: THREE.Mesh;
    Object_60: THREE.Mesh;
    Object_63: THREE.Mesh;
    Object_65: THREE.Mesh;
    Object_67: THREE.Mesh;
    Object_69: THREE.Mesh;
  };
  materials: {
    material_0: THREE.MeshStandardMaterial;
    material_1: THREE.MeshStandardMaterial;
    material_2: THREE.MeshPhysicalMaterial;
    ["Glass_-_Light_Color"]: THREE.MeshStandardMaterial;
    ["Plastic_-_Translucent_Matte_White"]: THREE.MeshPhysicalMaterial;
    material_3: THREE.MeshStandardMaterial;
    material_4: THREE.MeshPhysicalMaterial;
    material_5: THREE.MeshPhysicalMaterial;
    material_6: THREE.MeshStandardMaterial;
    material_7: THREE.MeshStandardMaterial;
  };
};

const IPhone15Model = ({
  backPhoneTextureURL,
  backPhoneTextureURLs,
}: customProps) => {
  const { nodes, materials } = useGLTF(
    "/models/iPhone15/scene.gltf"
  ) as unknown as GLTFResult;

  // Tải tất cả các texture từ các URL
  const backPhoneTextures = useTexture(backPhoneTextureURLs);

  // Cấu hình lại texture
  backPhoneTextures.forEach((texture) => {
    texture.flipY = false; // Đảm bảo texture không bị lật
    texture.colorSpace = THREE.SRGBColorSpace; // Cài đặt màu chuẩn
  });

  // Tìm texture mà bạn muốn sử dụng
  const backPhoneTextureIndex = backPhoneTextureURLs.findIndex(
    (url) => url === backPhoneTextureURL
  );

  // Chọn texture cần sử dụng
  const backPhoneTexture = backPhoneTextures[backPhoneTextureIndex];

  // const backTexture = useMemo(() => {
  //   const material = new THREE.MeshStandardMaterial({
  //     map: diffuse,
  //     bumpMap: roughness,
  //     roughnessMap: roughness,
  //     bumpScale: 3.5,
  //     roughness: 0.8,
  //     color: "#555555",
  //   });

  //   if (diffuse) {
  //     diffuse.wrapT = THREE.RepeatWrapping;
  //     diffuse.wrapS = THREE.RepeatWrapping;
  //     diffuse.repeat.set(9, 9);
  //     diffuse.needsUpdate = true;

  //     roughness.wrapT = THREE.RepeatWrapping;
  //     roughness.wrapS = THREE.RepeatWrapping;
  //     roughness.repeat.set(9, 9);
  //     roughness.needsUpdate = true;

  //     roughness.anisotropy = 8;
  //   }
  //   return material;
  // }, [diffuse, roughness]);

  const backMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      map: backPhoneTexture,
      roughness: 0.8,
    });
  }, [backPhoneTexture]);

  return (
    <group dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group name="root">
            <group name="GLTF_SceneRootNode" rotation={[Math.PI / 2, 0, 0]}>
              <group name="_0">
                <group
                  name="_1"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_5"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_5.geometry}
                    material={materials.material_0}
                  />
                </group>
                <group
                  name="_2"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_7"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_7.geometry}
                    material={materials.material_0}
                  />
                </group>
                <group
                  name="_3"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_9"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_9.geometry}
                    material={materials.material_0}
                  />
                </group>
                <group
                  name="_4"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_11"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_11.geometry}
                    material={materials.material_0}
                  />
                </group>
              </group>
              <group name="_5">
                <group
                  name="_6"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_14"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_14.geometry}
                    material={materials.material_1}
                  />
                </group>
                <group
                  name="_7"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_16"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_16.geometry}
                    material={materials.material_1}
                  />
                </group>
                <group
                  name="_8"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_18"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_18.geometry}
                    material={materials.material_1}
                  />
                </group>
                <group
                  name="_9"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_20"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_20.geometry}
                    material={materials.material_1}
                  />
                </group>
                <group
                  name="_10"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_22"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_22.geometry}
                    material={materials.material_1}
                  />
                </group>
                <group
                  name="_11"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_24"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_24.geometry}
                    material={materials.material_1}
                  />
                </group>
              </group>
              <group name="_12">
                <group
                  name="_13"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_27"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_27.geometry}
                    material={materials.material_2}
                  />
                </group>
                <group
                  name="_14"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_29"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_29.geometry}
                    material={materials.material_2}
                  />
                </group>
                <group
                  name="_15"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_31"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_31.geometry}
                    material={materials.material_2}
                  />
                </group>
                <group
                  name="_16"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_33"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_33.geometry}
                    material={materials.material_2}
                  />
                </group>
              </group>
              <group
                name="_17"
                position={[0.00993893, 72.95400238, 5.384974]}
                rotation={[-Math.PI / 2, 0, 0]}
                scale={[1, 0.99999988, 0.99999988]}
              >
                <mesh
                  name="Object_35"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_35.geometry}
                  material={materials["Glass_-_Light_Color"]}
                />
              </group>
              <group
                name="_18"
                position={[0.00993893, 72.95400238, 5.384974]}
                rotation={[-Math.PI / 2, 0, 0]}
                scale={[1, 0.99999988, 0.99999988]}
              >
                <mesh
                  name="Object_37"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_37.geometry}
                  material={materials["Plastic_-_Translucent_Matte_White"]}
                />
              </group>
              <group
                name="_19"
                position={[0.00993893, 72.95400238, 5.384974]}
                rotation={[-Math.PI / 2, 0, 0]}
                scale={[1, 0.99999988, 0.99999988]}
              >
                <mesh
                  name="Object_39"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_39.geometry}
                  material={materials.material_3}
                />
                <mesh
                  name="Object_40"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_40.geometry}
                  material={backMaterial}
                />

                <mesh
                  name="Object_41"
                  castShadow
                  receiveShadow
                  geometry={nodes.Object_41.geometry}
                  material={materials.material_5}
                />
              </group>
              <group name="_20">
                <group
                  name="_21"
                  position={[0.01017341, 72.95400238, 5.38505316]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_44"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_44.geometry}
                    material={materials.material_6}
                  />
                </group>
                <group
                  name="_22"
                  position={[0.01017341, 72.95400238, 5.38505316]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_46"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_46.geometry}
                    material={materials.material_5}
                  />
                </group>
                <group
                  name="_23"
                  position={[0.01017341, 72.95400238, 5.38505316]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_48"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_48.geometry}
                    material={materials.material_5}
                  />
                </group>
                <group
                  name="_24"
                  position={[0.01017341, 72.95400238, 5.38505316]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_50"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_50.geometry}
                    material={materials.material_5}
                  />
                </group>
                <group
                  name="_25"
                  position={[0.01017341, 72.95400238, 5.38505316]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_52"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_52.geometry}
                    material={materials.material_5}
                  />
                </group>
                <group
                  name="_26"
                  position={[0.01017341, 72.95400238, 5.38505316]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_54"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_54.geometry}
                    material={materials.material_5}
                  />
                </group>
                <group
                  name="_27"
                  position={[0.01017341, 72.95400238, 5.38505316]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_56"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_56.geometry}
                    material={materials.material_5}
                  />
                </group>
                <group
                  name="_28"
                  position={[0.01017341, 72.95400238, 5.38505316]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_58"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_58.geometry}
                    material={materials.material_6}
                  />
                </group>
                <group
                  name="_29"
                  position={[0.01017341, 72.95400238, 5.38505316]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_60"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_60.geometry}
                    material={materials.material_6}
                  />
                </group>
              </group>
              <group name="_30">
                <group
                  name="_31"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_63"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_63.geometry}
                    material={materials.material_7}
                  />
                </group>
                <group
                  name="_32"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_65"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_65.geometry}
                    material={materials.material_0}
                  />
                </group>
                <group
                  name="_33"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_67"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_67.geometry}
                    material={materials.material_0}
                  />
                </group>
                <group
                  name="_34"
                  position={[0.00993893, 72.95400238, 5.384974]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[1, 0.99999988, 0.99999988]}
                >
                  <mesh
                    name="Object_69"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_69.geometry}
                    material={materials.material_0}
                  />
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};

useGLTF.preload("/models/iPhone15/scene.gltf");

export default IPhone15Model;
