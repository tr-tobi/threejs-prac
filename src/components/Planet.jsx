import {
  useTexture,
  Line,
  useCursor,
  Billboard,
  Text,
  shaderMaterial,
} from "@react-three/drei";
import { useCallback, useRef, useMemo, useState, useEffect } from "react";
import { extend, useFrame } from "@react-three/fiber";
import { planetData } from "../data";
import { useResources } from "../useResources";
import * as THREE from "three";
import { getSolarSystemOpacity } from "../data";

const FresnelMaterial = shaderMaterial(
  {
    uPower: 0.5,
    uBaseColor: new THREE.Color("#091326"),
    uFresnelColor: new THREE.Color("#b1b8bb"),
    uIntensity: 0.1,
  },
  `
    varying vec3 vNormal;
    varying vec3 vViewPosition;

    void main() {
      vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal);
      vViewPosition = -viewPosition.xyz;
      gl_Position = projectionMatrix * viewPosition;
    }
  `,
  `
    uniform float uPower;
    uniform vec3 uBaseColor;
    uniform vec3 uFresnelColor;
    uniform float uIntensity;
    varying vec3 vNormal;
    varying vec3 vViewPosition;

    void main() {
      float fresnel = pow(
        1.0 - max(dot(normalize(vNormal), normalize(vViewPosition)), 0.0),
        uPower
      );
      vec3 color = mix(uBaseColor, uFresnelColor, fresnel);
      gl_FragColor = vec4(color, fresnel * uIntensity);
    }
  `,
);

extend({ FresnelMaterial });

export function Planet({
  planet,
  children,
}) {
  const {
    isPaused,
    handlePlanetSelect,
    registerPlanetMesh,
    playingGame,
    orbitSpeed,
  } = useResources();
  const colorMap = useTexture(planet.texture);
  const meshRef = useRef(null);
  const orbitRef = useRef(null);
  const matRef = useRef();
  const multiplierRef = useRef(orbitSpeed)
  const bodyMaterialRef = useRef(null);
  const labelRef = useRef(null);
  const ringMaterialRef = useRef(null);
  const orbitLineRef = useRef(null);
  const [hovered, setHovered] = useState();
  useCursor(hovered /*'pointer', 'auto', document.body*/);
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
    handlePlanetSelect(planetIndex);
  };

  useEffect(() => {
    multiplierRef.current = orbitSpeed;
  }, [orbitSpeed])

  useFrame((state, delta) => {
    const opacity = getSolarSystemOpacity(state.camera.position.length());
    if (bodyMaterialRef.current) bodyMaterialRef.current.opacity = opacity;
    if (labelRef.current?.material) {
      labelRef.current.material.transparent = true;
      labelRef.current.material.opacity = opacity;
    }
    if (ringMaterialRef.current) ringMaterialRef.current.opacity = opacity;
    if (orbitLineRef.current?.material) {
      orbitLineRef.current.material.opacity = opacity;
    }
    if (matRef.current) {
      matRef.current.uIntensity =
        (1.4 + Math.sin(state.clock.elapsedTime * 2) * 0.25) * opacity;
    }

    if (isPaused || playingGame) return;
    meshRef.current.rotation.y += (planet.rotationSpeed * multiplierRef.current) * delta;
    orbitRef.current.rotation.y += (planet.orbitSpeed * multiplierRef.current) * delta;
  });

  return (
    <>
      <group key={planet.name} ref={orbitRef} position={[0, 0, 0]} visible={!playingGame}>
        <mesh
          ref={registerMesh}
          position={planet.position}
          onClick={playingGame ? null : handleCameraFocus}
          onPointerOver={() => playingGame ? setHovered(false) : setHovered(true)}
          onPointerOut={() => setHovered(false)}
          receiveShadow
        >
          <sphereGeometry args={[planet.size, 32, 32]} />
          <meshPhysicalMaterial
            ref={bodyMaterialRef}
            map={colorMap}
            side={THREE.DoubleSide}
            transparent
            metalness={0}
            roughness={0.7}
            clearcoat={0.1}
            clearcoatRoughness={0.5}
          />
          <Billboard position={[0, planet.size + 0.3, 0]}>
            <Text ref={labelRef} fontSize={0.3}>{planet.name}</Text>
          </Billboard>
        </mesh>
        <mesh position={planet.position} receiveShadow>
          <sphereGeometry args={[planet.size + 0.01, 32, 32]} />
          <fresnelMaterial
            ref={matRef}
            transparent
            depthWrite={false}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        {planet.name === "Saturn" ||
        planet.name === "Jupiter" ||
        planet.name === "Neptune" ||
        planet.name === "Uranus" ? (
          <mesh position={planet.position} rotation={[-Math.PI / 2, 100, 5]}>
            <ringGeometry args={[planet.size + 0.1, planet.size + 0.5, 32]} />
            <meshStandardMaterial
              ref={ringMaterialRef}
              color="white"
              side={THREE.DoubleSide}
              transparent
            />
          </mesh>
        ) : null}
        {children}
      </group>
      <Line
        ref={orbitLineRef}
        points={points}
        color="white"
        lineWidth={0.3}
        transparent
      />
    </>
  );
}
