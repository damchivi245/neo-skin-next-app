// // src/components/3d-model/ProductModel.tsx
// "use client";

// import { useGLTF } from "@react-three/drei";
// import { useTexture } from "@react-three/drei";
// import React from "react";

// // Dùng hook useGLTF để tải mô hình GLTF
// const ProductModel = ({ modelPath, image, position, scale, rotation }) => {
//   // Tải mô hình GLTF
//   const { nodes, isReady } = useGLTF(modelPath);
//   // Tải texture cho mô hình
//   const texture = useTexture(image || "/defaultTexture.jpg");

//   // Nếu mô hình chưa tải xong hoặc không có geometry, return null để tránh lỗi
//   if (!isReady || !nodes || !nodes.model?.geometry) return null;

//   return (
//     <mesh
//       geometry={nodes.model.geometry}
//       position={position || [0, 0, 0]}
//       scale={scale || [1, 1, 1]}
//       rotation={rotation || [0, 0, 0]}
//     >
//       <meshStandardMaterial map={texture} />
//     </mesh>
//   );
// };

// export default ProductModel;
