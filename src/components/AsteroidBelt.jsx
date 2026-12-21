import { Instances, Instance } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import { planetData } from '../data';
import { useResources } from '../useResources';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

function getPlanet(planetName) {
  const planet = planetData.find(({ name }) => name === planetName);

  if (!planet) {
    throw new Error(`AsteroidBelt requires ${planetName} in planetData.`);
  }

  return planet;
}

function getOrbitRadius(planet) {
  return Math.hypot(planet.position[0], planet.position[2]);
}

const mars = getPlanet('Mars');
const jupiter = getPlanet('Jupiter');
const largestAsteroidRadius = 0.4;
const extraClearance = 0.3;
const innerRadius =
  getOrbitRadius(mars) + mars.size + largestAsteroidRadius + extraClearance;
const outerRadius =
  getOrbitRadius(jupiter) - jupiter.size - largestAsteroidRadius - extraClearance;

if (outerRadius <= innerRadius) {
  throw new Error('There is not enough space for the asteroid belt.');
}

function randomFromSeed(seed) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

export function AsteroidBelt({ count = 300 }) {
    const { orbitSpeed } = useResources();
    const orbitRef = useRef(null)
    const multiplierRef = useRef(orbitSpeed)

    useFrame((state, delta) => {
        orbitRef.current.rotation.y += (0.084 * multiplierRef.current) * delta;
    })

  const rocks = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const seed = i * 6;
        const angle =
          (i / count) * Math.PI * 2 + randomFromSeed(seed + 1) * 0.2;
        const radius = THREE.MathUtils.lerp(
          innerRadius,
          outerRadius,
          randomFromSeed(seed + 2),
        );
        return {
          position: [
            Math.cos(angle) * radius,
            (randomFromSeed(seed + 3) - 0.5) * 0.6,
            Math.sin(angle) * radius,
          ],
          rotation: [
            randomFromSeed(seed + 4) * 3,
            randomFromSeed(seed + 5) * 3,
            randomFromSeed(seed + 6) * 3,
          ],
          scale: THREE.MathUtils.lerp(0.1, 0.4, randomFromSeed(seed + 7)),
        };
      }),
    [count],
  );

  useEffect(()=> {
    multiplierRef.current = orbitSpeed;
  }, [orbitSpeed])

  return (
    <Instances limit={count} range={count} ref={orbitRef} position={[0, 0, 0]} receiveShadow>
      <icosahedronGeometry args={[0.5, 1]} />
      <meshStandardMaterial color="#715944" roughness={0.9} />
      {rocks.map((props, i) => (
        <Instance
          key={i}
          {...props}
          onClick={(e) => {
            e.stopPropagation();
            console.log(`Clicked Asteroid ${i}`);
          }}
        />
      ))}
    </Instances>
  );
}