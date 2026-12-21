import { useFrame } from "@react-three/fiber";
import {  useTexture } from "@react-three/drei";
import sunMap from "../assets/sunmap.jpg";
import * as THREE from "three";
import { useEffect, useRef } from "react";
import { useResources } from "../useResources";


export function Sun() {
  const { sunMeshRef, orbitSpeed } = useResources();
  const colorMap = useTexture(sunMap);
  const multiplierRef = useRef(orbitSpeed)

  useEffect(() => {
    multiplierRef.current = orbitSpeed;
  }, [orbitSpeed])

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