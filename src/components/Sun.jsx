import { useFrame } from "@react-three/fiber";
import {  useTexture } from "@react-three/drei";
import sunMap from "../assets/sunmap.jpg";
import * as THREE from "three";
import { lensflare } from "three/examples/jsm/tsl/display/LensflareNode.js";


export function Sun({ sunMeshRef }) {
  const colorMap = useTexture(sunMap);

  useFrame((state, delta) => {
    sunMeshRef.current.rotation.y += 0.38 * delta;
  });
  return (
    <mesh ref={sunMeshRef} position={[0, 0, 0]} userData={{ lensflare: 'no-occlusion' }}>
      <sphereGeometry args={[3, 48, 48]} />
      <meshBasicMaterial map={colorMap} side={THREE.DoubleSide} />
    </mesh>
  );
}