import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  useTexture,
  Stars,
  KeyboardControls,
  useKeyboardControls,
} from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import { Vector3 } from "three";
import { planetData, Planet } from "./data";

import "./App.css";

const Controls = {
  forward: "forward",
  backward: "backward",
  left: "left",
  right: "right",
};

const keyboardMap = [
  { name: Controls.forward, keys: ["ArrowUp", "KeyW"] },
  { name: Controls.backward, keys: ["ArrowDown", "KeyS"] },
  { name: Controls.left, keys: ["ArrowLeft", "KeyA"] },
  { name: Controls.right, keys: ["ArrowRight", "KeyD"] },
];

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
      previousPosition.current.z + 5,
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

function Sun() {
  const colorMap = useTexture("src/assets/sunmap.jpg");
  const meshRef = useRef(null);

  useFrame((state, delta) => {
    meshRef.current.rotation.y += 0.38 * delta;
  });
  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[3, 48, 48]} />
      <meshBasicMaterial map={colorMap} />
    </mesh>
  );
}

function Moon() {
  const colorMap = useTexture("src/assets/moonmap.png");
  const meshRef = useRef(null);

  useFrame((state, delta) => {
    meshRef.current.rotation.y += 0.2 * delta;
  });

  return (
    <mesh ref={meshRef} position={[5, 0, 0]}>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial map={colorMap} />
    </mesh>
  );
}

function RocketShip() {
  const meshRef = useRef(null);
  const [, get] = useKeyboardControls();

  useFrame((state, delta) => {
    const { forward, backward, left, right } = get();
    const movement = 3 * delta;
    if (forward) meshRef.current.position.y += movement;
    if (backward) meshRef.current.position.y -= movement;
    if (left) meshRef.current.position.x -= movement;
    if (right) meshRef.current.position.x += movement;
  });

  return (
    <mesh ref={meshRef} position={[0, -2, 0]}>
      <coneGeometry args={[0.5, 1.5, 32]} />
      <meshStandardMaterial color="#ff0000" />
    </mesh>
  );
}

function App() {
  const [focusedPlanet, setFocusedPlanet] = useState(null);
  const controlsRef = useRef(null);
  const [currentPlanet, setCurrentPlanet] = useState([]);


  return (
    <div id="center">
      <KeyboardControls map={keyboardMap}>
        <Canvas camera={{ position: [20, 5, 20], fov: 75 }}>
          <color attach="background" args={["#000000"]} />
          <ambientLight intensity={1} />
          <directionalLight color="white" position={[0, 0, 5]} />
          <Sun />
          {planetData.map((planet) => (
            <Planet
              key={planet.name}
              planet={planet}
              setFocusedPlanet={setFocusedPlanet}
              setCurrentPlanet={setCurrentPlanet}
            />
          ))}
          <CameraFollower target={focusedPlanet} controlsRef={controlsRef} />
          <MovingStars />
          <OrbitControls
            ref={controlsRef}
            enableDamping
            enablePan={false}
            minPolarAngle={0.2}
            maxPolarAngle={Math.PI / 2 - 0.1}
          />
        </Canvas>
      </KeyboardControls>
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
    </div>
  );
}

export default App;
