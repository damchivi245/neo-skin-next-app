import * as THREE from "three";
import React, { useMemo } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import { GLTF } from "three-stdlib";
import { customProps } from "./iPhone15";

type GLTFResult = GLTF & {
  nodes: {
    Object_10: THREE.Mesh;
    Object_12: THREE.Mesh;
    Object_14: THREE.Mesh;
    Object_16: THREE.Mesh;
    Object_18: THREE.Mesh;
    Object_20: THREE.Mesh;
    Object_22: THREE.Mesh;
    Object_24: THREE.Mesh;
    Object_26: THREE.Mesh;
    Object_28: THREE.Mesh;
    Object_30: THREE.Mesh;
    Object_32: THREE.Mesh;
    Object_34: THREE.Mesh;
    Object_36: THREE.Mesh;
    Object_38: THREE.Mesh;
    Object_40: THREE.Mesh;
    Object_42: THREE.Mesh;
    Object_44: THREE.Mesh;
    Object_46: THREE.Mesh;
    Object_48: THREE.Mesh;
    Object_50: THREE.Mesh;
    Object_52: THREE.Mesh;
    Object_54: THREE.Mesh;
    Object_56: THREE.Mesh;
    Object_58: THREE.Mesh;
    Object_60: THREE.Mesh;
    Object_62: THREE.Mesh;
    Object_64: THREE.Mesh;
    Object_66: THREE.Mesh;
    Object_68: THREE.Mesh;
    Object_70: THREE.Mesh;
    Object_72: THREE.Mesh;
    Object_74: THREE.Mesh;
    Object_76: THREE.Mesh;
    Object_78: THREE.Mesh;
    Object_80: THREE.Mesh;
    Object_82: THREE.Mesh;
    Object_84: THREE.Mesh;
    Object_86: THREE.Mesh;
    Object_88: THREE.Mesh;
    Object_90: THREE.Mesh;
    Object_92: THREE.Mesh;
    Object_94: THREE.Mesh;
    Object_96: THREE.Mesh;
    Object_99: THREE.Mesh;
    Object_101: THREE.Mesh;
    Object_103: THREE.Mesh;
    Object_105: THREE.Mesh;
    Object_107: THREE.Mesh;
    Object_109: THREE.Mesh;
    Object_111: THREE.Mesh;
    Object_113: THREE.Mesh;
    Object_115: THREE.Mesh;
    Object_117: THREE.Mesh;
    Object_119: THREE.Mesh;
    Object_121: THREE.Mesh;
    Object_123: THREE.Mesh;
    Object_125: THREE.Mesh;
    Object_127: THREE.Mesh;
    Object_129: THREE.Mesh;
    Object_131: THREE.Mesh;
  };
  materials: {
    AibnXCKcAbewWhH: THREE.MeshStandardMaterial;
    WeLyzRwUVIhQGgM: THREE.MeshStandardMaterial;
    UhoCLqHkvkDmxOA: THREE.MeshStandardMaterial;
    zhGRTuGrQoJflBD: THREE.MeshStandardMaterial;
    zCLdUynNQOzVMqx: THREE.MeshStandardMaterial;
    jwuTsnFxKtBUxpK: THREE.MeshStandardMaterial;
    lmWQsEjxpsebDlK: THREE.MeshStandardMaterial;
    MycfwscjQZRVSoj: THREE.MeshStandardMaterial;
    bsmYIMHYRqMuLqz: THREE.MeshStandardMaterial;
    LtEafgAVRolQqRw: THREE.MeshStandardMaterial;
    iyDJFXmHelnMTbD: THREE.MeshStandardMaterial;
    eJObPwhgFzvfaoZ: THREE.MeshStandardMaterial;
    nDsMUuDKliqGFdU: THREE.MeshStandardMaterial;
    CRQixVLpahJzhJc: THREE.MeshStandardMaterial;
    IcpudUyxprDYhfw: THREE.MeshStandardMaterial;
    YYwBgwvcyZVOOAA: THREE.MeshStandardMaterial;
    SLGkCohDDelqXBu: THREE.MeshStandardMaterial;
    WDumMKBWVQxmraD: THREE.MeshStandardMaterial;
    WnHKXHhScfUbJQi: THREE.MeshStandardMaterial;
    ZNhRrZtaKWQYAab: THREE.MeshStandardMaterial;
    fNHiBfcxHUJCahl: THREE.MeshStandardMaterial;
    bsEIHfblEXNcUMs: THREE.MeshStandardMaterial;
    SABLxXNNESCdgUy: THREE.MeshStandardMaterial;
    LpqXZqhaGCeSzdu: THREE.MeshStandardMaterial;
    sIfSZcqgDlKMJPf: THREE.MeshStandardMaterial;
    gMtYExgrEUqPfln: THREE.MeshStandardMaterial;
    uInNDOueKeBTGQB: THREE.MeshStandardMaterial;
    hmEmmncwVomyUTC: THREE.MeshStandardMaterial;
    KclpPzxoRwZAoer: THREE.MeshStandardMaterial;
    wjAYtisbflXilXi: THREE.MeshStandardMaterial;
    zobIbiekuagXEVU: THREE.MeshStandardMaterial;
    RyKTMHTpkkwQkvB: THREE.MeshStandardMaterial;
    JvMFZolVCdpPqjj: THREE.MeshStandardMaterial;
    UBYmHfGRfHbOXyc: THREE.MeshStandardMaterial;
    gOXiFODBFKnUyyU: THREE.MeshStandardMaterial;
    eBwkWuOBScacrgP: THREE.MeshStandardMaterial;
    sfCQkHOWyrsLmor: THREE.MeshStandardMaterial;
    CdgEAaPUlrQWQuD: THREE.MeshStandardMaterial;
    ZCDwChwkbBfITSW: THREE.MeshStandardMaterial;
    XCYkeTCxqFmKTKe: THREE.MeshStandardMaterial;
  };
};

const Laptop = ({ backPhoneTextureURL, backPhoneTextureURLs }: customProps) => {
  const { nodes, materials } = useGLTF(
    "/models/Laptop/scene.gltf"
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

  const backMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      map: backPhoneTexture,
      roughness: 0.8,
    });
  }, [backPhoneTexture]);

  Object.values(materials).forEach((material) => {
    console.log(material.name, material.opacity, material.map);
  });
  return (
    // <group {...props} dispose={null}>
    <group dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group name="root">
            <group name="GLTF_SceneRootNode" rotation={[Math.PI / 2, 0, 0]}>
              <group
                name="tracking_node_placeholder_69"
                rotation={[Math.PI / 2, 0, 0]}
              >
                <group name="sCDUJzdvWbkmEnT_67">
                  <group name="yaDJHrkCfFXlcxO_66">
                    <group name="IUVWFQvhObogHoJ_65">
                      <group name="XUSrUKqmCVOWkVt_64">
                        <group name="BoBvWqDHZjAeVrp_44">
                          <group name="BcjQsesUEBYnKoM_0">
                            <mesh
                              name="Object_10"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_10.geometry}
                              material={materials.AibnXCKcAbewWhH}
                            />
                          </group>
                          <group name="BMRxbFrXdGVXapn_1">
                            <mesh
                              name="Object_12"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_12.geometry}
                              material={materials.WeLyzRwUVIhQGgM}
                            />
                          </group>
                          <group name="bULwzZWcFpZxJkG_2">
                            <mesh
                              name="Object_14"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_14.geometry}
                              material={materials.UhoCLqHkvkDmxOA}
                            />
                          </group>
                          <group name="CJAQSkFmaCOLnah_3">
                            <mesh
                              name="Object_16"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_16.geometry}
                              material={materials.zhGRTuGrQoJflBD}
                            />
                          </group>
                          <group name="dcJxdlEFKMVLbfj_4">
                            <mesh
                              name="Object_18"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_18.geometry}
                              material={backMaterial}
                            />
                          </group>
                          <group name="DXClxamwHRBRJcJ_5">
                            <mesh
                              name="Object_20"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_20.geometry}
                              material={backMaterial}
                            />
                          </group>
                          <group name="eEDJDQDQQpAlFLR_6">
                            <mesh
                              name="Object_22"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_22.geometry}
                              material={backMaterial}
                            />
                          </group>
                          <group name="EkEhIUqwYBQVZUT_7">
                            <mesh
                              name="Object_24"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_24.geometry}
                              material={backMaterial}
                            />
                          </group>
                          <group name="EkfKXxkPaSHjDtP_8">
                            <mesh
                              name="Object_26"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_26.geometry}
                              material={backMaterial}
                            />
                          </group>
                          <group name="FoxumPUtvMVSIQz_9">
                            <mesh
                              name="Object_28"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_28.geometry}
                              material={backMaterial}
                            />
                          </group>
                          <group name="FYHusgfNSPjDjSu_10">
                            <mesh
                              name="Object_30"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_30.geometry}
                              material={backMaterial}
                            />
                          </group>
                          <group name="gBoAkeTtukenhWq_11">
                            <mesh
                              name="Object_32"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_32.geometry}
                              material={backMaterial}
                            />
                          </group>
                          <group name="HgNMqanjwlZZAOv_12">
                            <mesh
                              name="Object_34"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_34.geometry}
                              material={backMaterial}
                            />
                          </group>
                          <group name="HKglYOjqEuUiDcK_13">
                            <mesh
                              name="Object_36"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_36.geometry}
                              material={materials.jwuTsnFxKtBUxpK}
                            />
                          </group>
                          <group name="hspaCPnSDNUJHAG_14">
                            <mesh
                              name="Object_38"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_38.geometry}
                              material={materials.nDsMUuDKliqGFdU}
                            />
                          </group>
                          <group name="HZDoNBZMZsNTsVe_15">
                            <mesh
                              name="Object_40"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_40.geometry}
                              material={materials.LtEafgAVRolQqRw}
                            />
                          </group>
                          <group name="iikabETxQFfJEem_16">
                            <mesh
                              name="Object_42"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_42.geometry}
                              material={materials.CRQixVLpahJzhJc}
                            />
                          </group>
                          <group name="jcWJTOAOShYbccw_17">
                            <mesh
                              name="Object_44"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_44.geometry}
                              material={materials.IcpudUyxprDYhfw}
                            />
                          </group>
                          <group name="JexNBRezsJZplFU_18">
                            <mesh
                              name="Object_46"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_46.geometry}
                              material={materials.jwuTsnFxKtBUxpK}
                            />
                          </group>
                          <group name="khECtsAtHglteMB_19">
                            <mesh
                              name="Object_48"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_48.geometry}
                              material={materials.YYwBgwvcyZVOOAA}
                            />
                          </group>
                          <group name="LttXdHRCykGpOyb_20">
                            <mesh
                              name="Object_50"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_50.geometry}
                              material={materials.jwuTsnFxKtBUxpK}
                            />
                          </group>
                          <group name="MLLCVeaLPFKfpMI_21">
                            <mesh
                              name="Object_52"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_52.geometry}
                              material={materials.jwuTsnFxKtBUxpK}
                            />
                          </group>
                          <group name="MSvtIRGpODFmbIn_22">
                            <mesh
                              name="Object_54"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_54.geometry}
                              material={materials.SLGkCohDDelqXBu}
                            />
                          </group>
                          <group name="mYemcOocmDhPlUX_23">
                            <mesh
                              name="Object_56"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_56.geometry}
                              material={materials.WDumMKBWVQxmraD}
                            />
                          </group>
                          <group name="OXjUsVQnIlkDrZa_24">
                            <mesh
                              name="Object_58"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_58.geometry}
                              material={materials.WnHKXHhScfUbJQi}
                            />
                          </group>
                          <group name="pVvVRTSPvpyfGNE_25">
                            <mesh
                              name="Object_60"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_60.geometry}
                              material={materials.jwuTsnFxKtBUxpK}
                            />
                          </group>
                          <group name="QgXnkTZyDqCQpCk_26">
                            <mesh
                              name="Object_62"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_62.geometry}
                              material={materials.ZNhRrZtaKWQYAab}
                            />
                          </group>
                          <group name="rMhEQHgWLZWXzLG_27">
                            <mesh
                              name="Object_64"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_64.geometry}
                              material={materials.IcpudUyxprDYhfw}
                            />
                          </group>
                          <group name="RyWgIoOOwmdKlnQ_28">
                            <mesh
                              name="Object_66"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_66.geometry}
                              material={materials.fNHiBfcxHUJCahl}
                            />
                          </group>
                          <group name="SDuwtEsnNduSSwf_29">
                            <mesh
                              name="Object_68"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_68.geometry}
                              material={materials.bsEIHfblEXNcUMs}
                            />
                          </group>
                          <group name="sQoYyGpBtOFkxlB_30">
                            <mesh
                              name="Object_70"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_70.geometry}
                              material={materials.CRQixVLpahJzhJc}
                            />
                          </group>
                          <group name="TLIJmrBJnDhoxJE_31">
                            <mesh
                              name="Object_72"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_72.geometry}
                              material={materials.SABLxXNNESCdgUy}
                            />
                          </group>
                          <group name="TqfPCmGXMEJttDv_32">
                            <mesh
                              name="Object_74"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_74.geometry}
                              material={materials.LpqXZqhaGCeSzdu}
                            />
                          </group>
                          <group name="UJKMWhpvMdqjnoM_33">
                            <mesh
                              name="Object_76"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_76.geometry}
                              material={materials.sIfSZcqgDlKMJPf}
                            />
                          </group>
                          <group name="vAuyxjZlaAwXIiI_34">
                            <mesh
                              name="Object_78"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_78.geometry}
                              material={materials.bsmYIMHYRqMuLqz}
                            />
                          </group>
                          <group name="wAdQYvpjiXvjpyn_35">
                            <mesh
                              name="Object_80"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_80.geometry}
                              material={materials.jwuTsnFxKtBUxpK}
                            />
                          </group>
                          <group name="XFrrJGMTkvjIPfX_36">
                            <mesh
                              name="Object_82"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_82.geometry}
                              material={materials.gMtYExgrEUqPfln}
                            />
                          </group>
                          <group name="XmEJWcRmlkotJdx_37">
                            <mesh
                              name="Object_84"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_84.geometry}
                              material={materials.WnHKXHhScfUbJQi}
                            />
                          </group>
                          <group name="yEmivVbIjwnyaON_38">
                            <mesh
                              name="Object_86"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_86.geometry}
                              material={materials.nDsMUuDKliqGFdU}
                            />
                          </group>
                          <group name="YVNCsLxwBXwECqt_39">
                            <mesh
                              name="Object_88"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_88.geometry}
                              material={materials.bsEIHfblEXNcUMs}
                            />
                          </group>
                          <group name="ZABjfAfCTFAnCJS_40">
                            <mesh
                              name="Object_90"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_90.geometry}
                              material={materials.uInNDOueKeBTGQB}
                            />
                          </group>
                          <group name="zGmuvzWlQjLoXZb_41">
                            <mesh
                              name="Object_92"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_92.geometry}
                              material={materials.hmEmmncwVomyUTC}
                            />
                          </group>
                          <group name="ZUCWPMnPNxOkCew_42">
                            <mesh
                              name="Object_94"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_94.geometry}
                              material={materials.WeLyzRwUVIhQGgM}
                            />
                          </group>
                          <group name="ZWfiEHODMuFnYim_43">
                            <mesh
                              name="Object_96"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_96.geometry}
                              material={materials.KclpPzxoRwZAoer}
                            />
                          </group>
                        </group>
                        <group name="VCQqxpxkUlzqcJI_62">
                          <group name="aXVtPPoMqmRgmzr_45">
                            <mesh
                              name="Object_99"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_99.geometry}
                              material={materials.wjAYtisbflXilXi}
                            />
                          </group>
                          <group name="AYYuaeHOoOzRBFD_46">
                            <mesh
                              name="Object_101"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_101.geometry}
                              material={materials.zobIbiekuagXEVU}
                            />
                          </group>
                          <group name="EsQRFXIuhhkXDHc_47">
                            <mesh
                              name="Object_103"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_103.geometry}
                              material={backMaterial} /// Back Laptop --------------------------------------
                            />
                          </group>
                          <group name="fPdibardHSJwjJd_48">
                            <mesh
                              name="Object_105"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_105.geometry}
                              material={materials.jwuTsnFxKtBUxpK}
                            />
                          </group>
                          <group name="hfzIrgDnZGUCeIf_49">
                            <mesh
                              name="Object_107"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_107.geometry}
                              material={materials.JvMFZolVCdpPqjj}
                            />
                          </group>
                          <group name="hHhPbaoMyEYnAtT_50">
                            <mesh
                              name="Object_109"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_109.geometry}
                              material={materials.UBYmHfGRfHbOXyc}
                            />
                          </group>
                          <group name="JmtTIxqGsWGahBm_51">
                            <mesh
                              name="Object_111"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_111.geometry}
                              material={materials.uInNDOueKeBTGQB}
                            />
                          </group>
                          <group name="pcXqdAGEOhKeaFf_52">
                            <mesh
                              name="Object_113"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_113.geometry}
                              material={materials.gOXiFODBFKnUyyU}
                            />
                          </group>
                          <group name="rkvrbfDCpwDXEyy_53">
                            <mesh
                              name="Object_115"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_115.geometry}
                              material={materials.eBwkWuOBScacrgP}
                            />
                          </group>
                          <group name="terweEiSWGhyRJE_54">
                            <mesh
                              name="Object_117"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_117.geometry}
                              material={materials.jwuTsnFxKtBUxpK}
                            />
                          </group>
                          <group name="USdQzuJXNMiomIw_55">
                            <mesh
                              name="Object_119"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_119.geometry}
                              material={materials.jwuTsnFxKtBUxpK}
                            />
                          </group>
                          <group name="VDAbKiEOmWyaWvX_56">
                            <mesh
                              name="Object_121"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_121.geometry}
                              material={materials.nDsMUuDKliqGFdU}
                            />
                          </group>
                          <group name="VQmfhbMzfNAuKAD_57">
                            <mesh
                              name="Object_123"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_123.geometry}
                              material={materials.sfCQkHOWyrsLmor}
                            />
                          </group>
                          <group name="vttfLwUKvlhvIxZ_58">
                            <mesh
                              name="Object_125"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_125.geometry}
                              material={materials.CdgEAaPUlrQWQuD}
                            />
                          </group>
                          <group name="wAiStilElLYteOj_59">
                            <mesh
                              name="Object_127"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_127.geometry}
                              material={materials.ZCDwChwkbBfITSW}
                            />
                          </group>
                          <group name="XlcvJOqSiZcqDDS_60">
                            <mesh
                              name="Object_129"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_129.geometry}
                              material={materials.XCYkeTCxqFmKTKe}
                            />
                          </group>
                          <group name="ZtDnMGoWGySWyjB_61">
                            <mesh
                              name="Object_131"
                              castShadow
                              receiveShadow
                              geometry={nodes.Object_131.geometry}
                              material={materials.MycfwscjQZRVSoj}
                            />
                          </group>
                        </group>
                        <group name="yIwQWXMhgFCUjXk_63" />
                      </group>
                    </group>
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};

useGLTF.preload("/models/Laptop/scene.gltf");
export default Laptop;
