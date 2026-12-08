import { useTexture, Line, Html } from "@react-three/drei";
import { useRef, useMemo, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import mercuryMap from "./assets/mercurymap.jpg";
import venusMap from "./assets/venusmap.jpg";
import earthMap from "./assets/earthmap.jpg";
import marsMap from "./assets/marsmap.png";
import jupiterMap from "./assets/jupitermap.png";
import saturnMap from "./assets/saturnmap.png";
import uranusMap from "./assets/uranusmap.jpg";
import neptuneMap from "./assets/neptunemap.jpg";
import * as THREE from "three";

export const planetData = [
  {
    name: "Mercury",
    position: [-5, 0, 0],
    size: 0.25,
    texture: mercuryMap,
    orbitSpeed: 1.057,
    rotationSpeed: 0.26,
  },
  {
    name: "Venus",
    position: [-7 / Math.sqrt(2), 0, 7 / Math.sqrt(2)],
    size: 0.38,
    texture: venusMap,
    orbitSpeed: 0.574,
    rotationSpeed: -0.145,
  },
  {
    name: "Earth",
    position: [0, 0, 10],
    size: 0.4,
    texture: earthMap,
    axialTilt: (23.5 * Math.PI) / 180,
    orbitSpeed: 0.419,
    rotationSpeed: 2.094,
  },
  {
    name: "Mars",
    position: [12 / Math.sqrt(2), 0, 12 / Math.sqrt(2)],
    size: 0.3,
    texture: marsMap,
    orbitSpeed: 0.278,
    rotationSpeed: 2.055,
  },
  {
    name: "Jupiter",
    position: [15, 0, 0],
    size: 1.15,
    texture: jupiterMap,
    orbitSpeed: 0.084,
    rotationSpeed: 3.21,
  },
  {
    name: "Saturn",
    position: [18 / Math.sqrt(2), 0, -18 / Math.sqrt(2)],
    size: 0.95,
    texture: saturnMap,
    orbitSpeed: 0.047,
    rotationSpeed: 3.05,
  },
  {
    name: "Uranus",
    position: [0, 0, -21],
    size: 0.65,
    texture: uranusMap,
    orbitSpeed: 0.024,
    rotationSpeed: -2.42,
  },
  {
    name: "Neptune",
    position: [-24 / Math.sqrt(2), 0, -24 / Math.sqrt(2)],
    size: 0.62,
    texture: neptuneMap,
    orbitSpeed: 0.015,
    rotationSpeed: 2.515,
  },
];

export function Planet({ planet, setFocusedPlanet }) {
  const colorMap = useTexture(planet.texture);
  const meshRef = useRef(null);
  const orbitRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const [planetData, setPlanetData] = useState("");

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
    setFocusedPlanet(meshRef.current);
    fetchPlanetData();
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

  const fetchPlanetData = async () => {

    try {
      const response = await fetch(`https://api.api-ninjas.com/v1/planets?name=${planet.name}`, {
        method: "GET",
        headers: {
          "X-API-Key": import.meta.env.VITE_API_KEY,
          "Content-Type": "application/json",
        },
      });
      
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      const data = await response.json();
      setPlanetData(data);
      console.log(data);
    } catch (error) {
      console.error("Failed to fetch data:", error);
    }
  };

  return (
    <group key={planet.name} ref={orbitRef} position={[0, 0, 0]}>
      <Line points={points} color="white" lineWidth={0.3} />
      <mesh
        ref={meshRef}
        position={planet.position}
        onClick={handleCameraFocus}
        onPointerOver={handleHovered}
        onPointerOut={handleHovered}
      >
        <sphereGeometry args={[planet.size, 32, 32]} />
        <meshStandardMaterial map={colorMap} />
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
    </group>
  );
}
