import { useFrame } from "@react-three/fiber";
import {  useTexture } from "@react-three/drei";
import sunMap from "../assets/sunmap.jpg";
import * as THREE from "three";
import { useEffect, useRef } from "react";


export function Sun({ sunMeshRef, value }) {
  const colorMap = useTexture(sunMap);
  const multiplierRef = useRef(value)

  useEffect(() => {
    multiplierRef.current = value;
  }, [value])

  useFrame((state, delta) => {
    sunMeshRef.current.rotation.y += (0.38 * multiplierRef.current) * delta;
  });
  return (
    <mesh ref={sunMeshRef} position={[0, 0, 0]} userData={{ lensflare: 'no-occlusion' }}>
      <sphereGeometry args={[3, 48, 48]} />
      <meshBasicMaterial map={colorMap} side={THREE.DoubleSide} />
    </mesh>
  );
}