import { useTexture } from "@react-three/drei";
import { milkywayPlane } from "./data";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getSolarSystemOpacity } from "./components/solarSystemFade";

export default function MilkyWayPlane() {
  const colorMap = useTexture(milkywayPlane);
  const materialRef = useRef(null);
  const meshRef = useRef(null);

  useFrame(({ camera }) => {
    if (!materialRef.current) return;

    const cameraDistance = camera.position.length();
    materialRef.current.opacity = 1 - getSolarSystemOpacity(cameraDistance);
  });

  useFrame((state, delta) => {
    meshRef.current.rotation.z -= 0.01 * delta;
  })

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