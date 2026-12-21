import { useFrame } from "@react-three/fiber";
import {
  useTexture,
  Line
} from "@react-three/drei";
import { useRef, useMemo } from "react";
import moonMap from "../assets/moonmap.png";
import { useResources } from "../useResources";
import * as THREE from "three";

export function Moon({ position, scale }) {
  const { isPaused } = useResources();
  const meshRef = useRef(null);
  const orbitRef = useRef(null);
  const colorMap = useTexture(moonMap);

  const points = useMemo(() => {
      const pts = [];
      const segments = 64;
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * 2 * Math.PI;
        const x =
          Math.cos(angle) *
          Math.sqrt(position[0] ** 2 + position[2] ** 2) * scale;
        const z =
          Math.sin(angle) *
          Math.sqrt(position[0] ** 2 + position[2] ** 2) * scale;
        pts.push([x, 0, z]);
      }
      return pts;
    }, [position]);

  useFrame((_, delta) => {
    if (isPaused) return;
    if (orbitRef.current) orbitRef.current.rotation.y += 0.7 * delta;
    if (meshRef.current) meshRef.current.rotation.y += 0.2 * delta;
  });

  return (
    <group ref={orbitRef} position={position}>
      <Line points={points} color="white" lineWidth={0.1} />
      <mesh ref={meshRef} position={[0.9, 0, 0]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial side={THREE.DoubleSide} map={colorMap} />
      </mesh>
    </group>
  );
}