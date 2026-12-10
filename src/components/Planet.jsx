import { useTexture, Line, Html } from "@react-three/drei";
import { useCallback, useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { planetData } from "../data";
import * as THREE from "three";

export function Planet({ planet, onPlanetSelect, registerPlanetMesh, children }) {
  const colorMap = useTexture(planet.texture);
  const meshRef = useRef(null);
  const orbitRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const planetIndex = planetData.indexOf(planet);
  const registerMesh = useCallback(
    (mesh) => {
      meshRef.current = mesh;
      registerPlanetMesh(planetIndex, mesh);
    },
    [planetIndex, registerPlanetMesh],
  );

  const points = useMemo(() => {
    const pts = [];
    const segments = 64;
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * 2 * Math.PI;
      const x =
        Math.cos(angle) *
        Math.sqrt(planet.position[0] ** 2 + planet.position[2] ** 2);
      const z =
        Math.sin(angle) *
        Math.sqrt(planet.position[0] ** 2 + planet.position[2] ** 2);
      pts.push([x, 0, z]);
    }
    return pts;
  }, [planet.position]);

  const handleCameraFocus = () => {
    onPlanetSelect(planetIndex);
  };

  useFrame((state, delta) => {
    meshRef.current.rotation.y += planet.rotationSpeed * delta;
    orbitRef.current.rotation.y += planet.orbitSpeed * delta;
  });

  const handleHovered = () => {
    setHovered(!hovered);
    if (hovered === true) {
      document.body.style.cursor = "";
    } else {
      document.body.style.cursor = "pointer";
    }
  };

  return (
    <group key={planet.name} ref={orbitRef} position={[0, 0, 0]}>
      <Line points={points} color="white" lineWidth={0.3} />
      <mesh
        ref={registerMesh}
        position={planet.position}
        onClick={handleCameraFocus}
        onPointerOver={handleHovered}
        onPointerOut={handleHovered}
        receiveShadow
      >
        <sphereGeometry args={[planet.size, 32, 32]} />
        <meshStandardMaterial map={colorMap} side={THREE.DoubleSide}/>
        <Html
          style={{ display: hovered ? "block" : "none" }}
          position={[0, 1, 0]}
        >
          <div className="label">{planet.name}</div>
        </Html>
      </mesh>
      {planet.name === "Saturn" ||
      planet.name === "Jupiter" ||
      planet.name === "Neptune" ||
      planet.name === "Uranus" ? (
        <mesh position={planet.position} rotation={[-Math.PI / 2, 100, 5]}>
          <ringGeometry args={[planet.size + 0.1, planet.size + 0.5, 32]} />
          <meshStandardMaterial
            color="white"
            transparent
            opacity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
      ) : null}
      {children}
    </group>
  );
}