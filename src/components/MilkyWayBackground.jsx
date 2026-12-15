import { useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { milkywayPan } from "../data";
import * as THREE from "three";

export default function MilkyWayBackground({ controlsRef }) {
  const colorMap = useTexture(milkywayPan);
  const meshRef = useRef(null);
  const materialRef = useRef(null);

  useFrame(({ camera }) => {
    if (meshRef.current) {
      meshRef.current.position.copy(camera.position);
    }

    if (materialRef.current) {
      const distance = controlsRef.current?.getDistance() ?? 0;
      materialRef.current.opacity = THREE.MathUtils.smoothstep(
        distance,
        120,
        350,
      );
    }
  });

  return (
    <mesh ref={meshRef} rotation={[Math.PI/2, 0, 0]}>
      <sphereGeometry args={[500, 48, 48]} />
      <meshBasicMaterial
        ref={materialRef}
        map={colorMap}
        side={THREE.BackSide}
        transparent
        opacity={0}
        depthWrite={false}
      />
    </mesh>
  );
}