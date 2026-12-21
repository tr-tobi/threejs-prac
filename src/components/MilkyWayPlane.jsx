import { useTexture } from "@react-three/drei";
import { milkywayPlane } from "../data";
import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useResources } from "../useResources";
import * as THREE from "three";
import { getSolarSystemOpacity } from "../data";

export default function MilkyWayPlane() {
  const { orbitSpeed } = useResources();
  const colorMap = useTexture(milkywayPlane);
  const materialRef = useRef(null);
  const meshRef = useRef(null);
  const mulitiplierRef = useRef(orbitSpeed)

  useFrame(({ camera }) => {
    if (!materialRef.current) return;

    const cameraDistance = camera.position.length();
    materialRef.current.opacity = 1 - getSolarSystemOpacity(cameraDistance);
  });

  useFrame((state, delta) => {
    meshRef.current.rotation.z -= (0.01 * mulitiplierRef.current) * delta;
  })

  useEffect(() => {
    mulitiplierRef.current = orbitSpeed
  }, [orbitSpeed])

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 15, 0]} ref={meshRef}>
      <planeGeometry args={[800, 800]} />
      <meshBasicMaterial
        ref={materialRef}
        map={colorMap}
        blending={THREE.AdditiveBlending}
        transparent
        opacity={0}
        depthWrite={false}
        fog={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}