import { Billboard, Text, useTexture } from "@react-three/drei";
import * as THREE from "three";

export function PlacedPlanet({ planet, position }) {
  const colorMap = useTexture(planet.texture);

  return (
    <mesh
      position={[position.x, position.y, position.z]}
      castShadow
      receiveShadow
    >
      <sphereGeometry args={[planet.size, 32, 32]} />
      <meshPhysicalMaterial
        map={colorMap}
        side={THREE.DoubleSide}
        roughness={0.7}
        clearcoat={0.1}
        clearcoatRoughness={0.5}
      />
      <Billboard position={[0, planet.size + 0.3, 0]}>
        <Text fontSize={0.3}>{planet.name}</Text>
      </Billboard>
    </mesh>
  );
}
