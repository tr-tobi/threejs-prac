import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  useTexture,
  Stars,
  Line
} from "@react-three/drei";
import { useCallback, useEffect, useRef, useState, useMemo } from "react";
import { Vector3 } from "three";
import { planetData, Planet } from "./data";
import moonMap from "./assets/moonmap.png";
import { Bloom, EffectComposer, TiltShift } from "@react-three/postprocessing";
import { BlendFunction, KernelSize } from "postprocessing";
import * as THREE from "three";

import "./App.css";

function CameraFollower({ target, controlsRef }) {
  const { camera } = useThree();
  const previousPosition = useRef(new Vector3());
  const currentPosition = useRef(new Vector3());
  const deltaPosition = useRef(new Vector3());

  useEffect(() => {
    if (!target || !controlsRef.current) return;

    target.getWorldPosition(previousPosition.current);
    camera.position.set(
      previousPosition.current.x,
      previousPosition.current.y + 2,
      previousPosition.current.z + 15,
    );
    controlsRef.current.target.copy(previousPosition.current);
    controlsRef.current.update();
  }, [camera, controlsRef, target]);

  useFrame(() => {
    if (!target || !controlsRef.current) return;

    target.getWorldPosition(currentPosition.current);
    deltaPosition.current.subVectors(
      currentPosition.current,
      previousPosition.current,
    );
    camera.position.add(deltaPosition.current);
    controlsRef.current.target.add(deltaPosition.current);
    controlsRef.current.update();
    previousPosition.current.copy(currentPosition.current);
  });

  return null;
}

function MovingStars() {
  const starsRef = useRef(null);

  useFrame(({ clock }) => {
    const elapsedTime = clock.getElapsedTime();
    if (starsRef.current) {
      starsRef.current.rotation.x = elapsedTime * 0.01;
      starsRef.current.rotation.y = elapsedTime * 0.01;
    }
  });

  return <Stars radius={50} count={5000} factor={4} fade />;
}

function Moon({ position, scale }) {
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

function Sun({ sunMeshRef }) {
  const colorMap = useTexture("src/assets/sunmap.jpg");

  useFrame((state, delta) => {
    sunMeshRef.current.rotation.y += 0.38 * delta;
  });
  return (
    <mesh ref={sunMeshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[3, 48, 48]} />
      <meshBasicMaterial map={colorMap} side={THREE.DoubleSide} />
    </mesh>
  );
}

function App() {
  const [focusedPlanet, setFocusedPlanet] = useState(null);
  const controlsRef = useRef(null);
  const sunMeshRef = useRef(null);
  const [currentPlanet, setCurrentPlanet] = useState([]);
  const [planetIndex, setPlanetIndex] = useState(-1);
  const planetMeshes = useRef([]);

  const registerPlanetMesh = useCallback((index, mesh) => {
    planetMeshes.current[index] = mesh;
  }, []);

  const selectPlanet = useCallback(async (index) => {
    const planet = planetData[index];
    const mesh = planetMeshes.current[index];
    if (!planet || !mesh) return;

    setFocusedPlanet(mesh);
    setPlanetIndex(index);

    try {
      const response = await fetch(
        `https://api.api-ninjas.com/v1/planets?name=${planet.name}`,
        {
          method: "GET",
          headers: {
            "X-API-Key": import.meta.env.VITE_API_KEY,
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      setCurrentPlanet(await response.json());
    } catch (error) {
      console.error("Failed to fetch data:", error);
    }
  }, []);

  const handlePreviousPlanet = () => {
    const nextIndex =
      planetIndex === -1
        ? planetData.length - 1
        : (planetIndex - 1 + planetData.length) % planetData.length;
    selectPlanet(nextIndex);
  };

  const handleNextPlanet = () => {
    const nextIndex = (planetIndex + 1) % planetData.length;
    selectPlanet(nextIndex);
  };

  const handleReturnToSun = () => {
    setFocusedPlanet(sunMeshRef.current);
    setPlanetIndex(-1);
    setCurrentPlanet([]);
  };


  return (
    <div id="center">
        <Canvas shadows camera={{ position: [20, 5, 20], fov: 75 }}>
          <color attach="background" args={["#000000"]} />
          <ambientLight intensity={0.15} />
          <pointLight
            color="white"
            position={[0, 0, 0]}
            intensity={2}
            decay={0}
            castShadow
          />
          <Sun sunMeshRef={sunMeshRef} />
          <EffectComposer multisampling={4}>
            <TiltShift
              blendFunction={BlendFunction.ADD}
              offset={0}
              rotation={0}
              focusArea={0.25}
              feather={0.3}
              kernelSize={KernelSize.LARGE}
              resolutionScale={0.5}
            />
            <Bloom mipmapBlur luminanceThreshold={1} intensity={0.8}/>
          </EffectComposer>
          {planetData.map((planet) => (
            <Planet
              key={planet.name}
              planet={planet}
              onPlanetSelect={selectPlanet}
              registerPlanetMesh={registerPlanetMesh}
            >
              {planet.name === "Earth" && <Moon position={planet.position} scale={planet.scale} />}
              {planet.name === "Mars" && <Moon position={planet.position} scale={planet.scale}/>}
            </Planet>
          ))}
          <CameraFollower target={focusedPlanet} controlsRef={controlsRef} />
          <MovingStars />
          <OrbitControls
            ref={controlsRef}
            enableDamping
            enablePan={false}
            minPolarAngle={0.2}
            maxPolarAngle={Math.PI / 2 - 0.1}
            maxDistance={100}
            minDistance={5}
          />
        </Canvas>
      <div className="overlay">
        <h1 className="title">The Solar System</h1>
      </div>
      <div className="planetCard" style={{"display" : currentPlanet.length === 0 ? "none" : "block"}}>
          <h3><span className="yellow">Name:</span> {currentPlanet[0]?.name || "Neptune"}</h3>
          <h3><span className="yellow">Mass:</span> {currentPlanet[0]?.mass || 0.0537} Jupiter Masses</h3>
          <h3><span className="yellow">Period:</span> {currentPlanet[0]?.period || 59800}</h3>
          <h3><span className="yellow">Semi Major Axis:</span> {currentPlanet[0]?.semi_major_axis || 30.07} AU</h3>
          <h3><span className="yellow">Temperature:</span> {currentPlanet[0]?.temperature || 72} Kelvin</h3>
          <h3><span className="yellow">Distance From Earth:</span> {currentPlanet[0]?.distance_light_year || 0.000478} light-years</h3>
      </div>
      <div className="planetNavigation">
        <button onClick={handlePreviousPlanet} style={{"display": planetIndex === -1 ? "none" : "block"}}>Previous Planet</button>
        <button onClick={handleNextPlanet} style={{"display": planetIndex === -1 ? "none" : "block"}}>Next Planet</button>
      </div>
      <div className="sunNavigation">
        <button
          onClick={handleReturnToSun}
          style={{"display": planetIndex === -1 ? "none" : "block"}}
        >
          Return to Sun
        </button>
      </div>
    </div>
  );
}

export default App;
