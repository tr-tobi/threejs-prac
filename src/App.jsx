import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
} from "@react-three/drei";
import { useCallback, useRef, useState } from "react";
import { planetData } from "./data";
import { Bloom, EffectComposer, TiltShift } from "@react-three/postprocessing";
import { BlendFunction, KernelSize } from "postprocessing";
import { MovingStars } from "./components/MovingStars";
import { Moon } from "./components/Moon";
import { CameraFollower } from "./components/CameraFollower";
import { Sun } from "./components/Sun";
import { Planet } from "./components/Planet";
import "./App.css";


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
