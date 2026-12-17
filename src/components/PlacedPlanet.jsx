import { Billboard, Text, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { getSolarSystemOpacity } from "./solarSystemFade";

export function PlacedPlanet({ planet, position }) {
  const colorMap = useTexture(planet.texture);
  const materialRef = useRef(null);
  const labelRef = useRef(null);

  useFrame(({ camera }) => {
    const opacity = getSolarSystemOpacity(camera.position.length());
    if (materialRef.current) materialRef.current.opacity = opacity;
    if (labelRef.current?.material) {
      labelRef.current.material.transparent = true;
      labelRef.current.material.opacity = opacity;
    }
  });

  return (
    <mesh
      position={[position.x, position.y, position.z]}
      castShadow
      receiveShadow
    >
      <sphereGeometry args={[planet.size, 32, 32]} />
      <meshPhysicalMaterial
        ref={materialRef}
        map={colorMap}
        side={THREE.DoubleSide}
        transparent
        roughness={0.7}
        clearcoat={0.1}
        clearcoatRoughness={0.5}
      />
      <Billboard position={[0, planet.size + 0.3, 0]}>
        <Text ref={labelRef} fontSize={0.3}>{planet.name}</Text>
      </Billboard>
    </mesh>
  );
}
