import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, useProgress } from "@react-three/drei";
import {
  OrbitControls, CameraShake
} from "@react-three/drei";
import { useCallback, useEffect, useRef, useState } from "react";
import { planetData } from "./data";
import { EffectComposer, TiltShift } from "@react-three/postprocessing";
import { BlendFunction, KernelSize } from "postprocessing";
import { MovingStars } from "./components/MovingStars";
import { Moon } from "./components/Moon";
import { CameraFollower } from "./components/CameraFollower";
import { Sun } from "./components/Sun";
import { Planet } from "./components/Planet";
import { AsteroidBelt } from "./components/AsteroidBelt";
import { DropController } from "./components/DropController";
import { PlacedPlanet } from "./components/PlacedPlanet";
import { DistanceFadedLensFlare } from "./components/DistanceFadedLensFlare";
import Hud from "./components/Hud/Hud";
import LoadingScreen from "./components/Hud/LoadingScreen";
import { selectPlanet } from "./apiCalls";
import "./App.css";
import MilkyWayPlane from "./components/MilkyWayPlane";

function SceneLoadingScreen() {
  const { active, errors, loaded, progress, total } = useProgress();
  const [isMounted, setIsMounted] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const mountedAt = useRef(null);

  useEffect(() => {
    if (mountedAt.current === null) mountedAt.current = Date.now();
    if (active || total === 0 || progress < 100 || errors.length > 0) return;

    const remainingTime = Math.max(0, 900 - (Date.now() - mountedAt.current));
    const hideTimer = window.setTimeout(() => {
      setIsVisible(false);
      window.setTimeout(() => setIsMounted(false), 450);
    }, remainingTime);

    return () => window.clearTimeout(hideTimer);
  }, [active, errors.length, progress, total]);

  if (!isMounted) return null;

  return (
    <LoadingScreen
      errors={errors}
      isVisible={isVisible}
      loaded={loaded}
      progress={progress}
      total={total}
    />
  );
}

function createRandomPlanetOrder() {
  const order = planetData.map((_, index) => index);

  for (let index = order.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }

  return order;
}

function App() {
  const [focusedPlanet, setFocusedPlanet] = useState(null);
  const controlsRef = useRef(null);
  const sunMeshRef = useRef(null);
  const [currentPlanet, setCurrentPlanet] = useState([]);
  const [planetIndex, setPlanetIndex] = useState(-1);
  const [isPaused, setIsPaused] = useState(false);
  const planetMeshes = useRef([]);
  const [playingGame, setPlayingGame] = useState(false);
  const [draggingPlanetIndex, setDraggingPlanetIndex] = useState(-1);
  const [dragPosition, setDragPosition] = useState(null);
  const [dropRequest, setDropRequest] = useState(null);
  const [planetOrder, setPlanetOrder] = useState(() =>
    planetData.map((_, index) => index),
  );
  const [nextPlanetOrderPosition, setNextPlanetOrderPosition] = useState(0);
  const [placedPlanets, setPlacedPlanets] = useState([]);
  const [gameMessage, setGameMessage] = useState("");
  const activePointerId = useRef(null);
  const[value, setValue] = useState(1);


  const handleDragStart = (index, event) => {
    if (activePointerId.current !== null) return;

    event.preventDefault();
    activePointerId.current = event.pointerId;
    setDraggingPlanetIndex(index);
    setDragPosition({ x: event.clientX, y: event.clientY });
  };

  useEffect(() => {
    if (draggingPlanetIndex === -1) return;

    const pointerId = activePointerId.current;
    const handlePointerMove = (event) => {
      if (event.pointerId !== pointerId) return;
      setDragPosition({ x: event.clientX, y: event.clientY });
    };

    const handlePointerUp = (event) => {
      if (event.pointerId !== pointerId) return;

      setDropRequest({
        planetIndex: draggingPlanetIndex,
        clientX: event.clientX,
        clientY: event.clientY,
      });
      activePointerId.current = null;
      setDraggingPlanetIndex(-1);
      setDragPosition(null);
    };

    const handlePointerCancel = (event) => {
      if (event.pointerId !== pointerId) return;

      activePointerId.current = null;
      setDraggingPlanetIndex(-1);
      setDragPosition(null);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerCancel);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerCancel);
    };
  }, [draggingPlanetIndex]);

  const handleSceneDrop = useCallback(({ planetIndex: droppedPlanetIndex, point }) => {
    setDropRequest(null);

    if (!point) {
      setGameMessage("Drop the planet over the solar system.");
      return;
    }

    if (nextPlanetOrderPosition >= planetOrder.length) {
      setGameMessage("You placed every planet. Solar system complete!");
      return;
    }

    const planet = planetData[droppedPlanetIndex];
    if (!planet) {
      setGameMessage("That planet could not be identified. Try again.");
      return;
    }

    const expectedPlanetIndex = planetOrder[nextPlanetOrderPosition];
    if (droppedPlanetIndex !== expectedPlanetIndex) {
      setGameMessage(`Place ${planetData[expectedPlanetIndex].name} next.`);
      return;
    }

    const targetRadius = Math.hypot(planet.position[0], planet.position[2]);
    const dropRadius = Math.hypot(point.x, point.z);
    const orbitTolerance = 0.7;

    if (Math.abs(dropRadius - targetRadius) >= orbitTolerance) {
      setGameMessage(`That is not ${planet.name}'s orbit. Try again.`);
      return;
    }

    setPlacedPlanets((currentPlanets) => [
      ...currentPlanets,
      { planetIndex: droppedPlanetIndex, position: point },
    ]);

    const followingOrderPosition = nextPlanetOrderPosition + 1;
    setNextPlanetOrderPosition(followingOrderPosition);
    setGameMessage(
      followingOrderPosition === planetOrder.length
        ? "You placed every planet. Solar system complete!"
        : `${planet.name} is placed. Now place ${planetData[planetOrder[followingOrderPosition]].name}.`,
    );
  }, [nextPlanetOrderPosition, planetOrder]);

  const registerPlanetMesh = useCallback((index, mesh) => {
    planetMeshes.current[index] = mesh;
  }, []);

  const handlePlanetSelect = (index) =>
    selectPlanet(
      index,
      planetData,
      planetMeshes,
      setFocusedPlanet,
      setPlanetIndex,
      setCurrentPlanet,
    );

  const handlePreviousPlanet = () => {
    const nextIndex =
      planetIndex === -1
        ? planetData.length - 1
        : (planetIndex - 1 + planetData.length) % planetData.length;
    handlePlanetSelect(nextIndex);
  };

  const handleNextPlanet = () => {
    const nextIndex = (planetIndex + 1) % planetData.length;
    handlePlanetSelect(nextIndex);
  };

  const handleReturnToSun = () => {
    setFocusedPlanet(sunMeshRef.current);
    setPlanetIndex(-1);
    setCurrentPlanet([]);
  };

  const handleToggleGame = () => {
    const startingGame = !playingGame;
    setPlayingGame(startingGame);
    setPlacedPlanets([]);
    setNextPlanetOrderPosition(0);

    if (startingGame) {
      const newOrder = createRandomPlanetOrder();
      setPlanetOrder(newOrder);
      setGameMessage(`Place ${planetData[newOrder[0]].name} on its orbit.`);
    } else {
      setGameMessage("");
    }

    handleReturnToSun();
  };

  return (
    <div id="center">
        <Canvas
          shadows
          camera={{ position: [24, 6, 24], fov: 75, near: 0.1, far: 3000 }}
        >
          <color attach="background" args={["#000000"]} />
          <fog attach="fog" args={["#000000", 120, 350]} />
          <ambientLight intensity={0.15} />
          <pointLight
            color="white"
            position={[0, 0, 0]}
            intensity={2}
            decay={0}
            castShadow
          />
          <Environment resolution={128}>
            <Lightformer
              intensity={0.6}
              position={[0, 5, -10]}
              scale={[10, 5, 1]}
            />
            <Lightformer
              intensity={0.3}
              position={[-10, 2, 0]}
              scale={[5, 5, 1]}
            />
          </Environment>
          <MilkyWayPlane value={value}/>
          <Sun sunMeshRef={sunMeshRef} value={value}/>
          <EffectComposer multisampling={4}>
            <DistanceFadedLensFlare
              lensPosition={[0, 0, 0]}
              strength={0.2}
              opacity={0.1}
              secondaryGhosts={true}
              ghostScale={0.2}
              aditionalStreaks={true}
              starBurst={false}
              haloScale={0.2}
              glareSize={0.08}
            />
            <TiltShift
              blendFunction={BlendFunction.ADD}
              offset={0}
              rotation={0}
              focusArea={0.25}
              feather={0.3}
              kernelSize={KernelSize.LARGE}
              resolutionScale={0.5}
            />
          </EffectComposer>
          {planetData.map((planet) => (
            <Planet
              key={planet.name}
              planet={planet}
              isPaused={isPaused}
              onPlanetSelect={handlePlanetSelect}
              registerPlanetMesh={registerPlanetMesh}
              playingGame={playingGame}
              value={value}
            >
              {planet.name === "Earth" && <Moon position={planet.position} scale={planet.scale} isPaused={isPaused} />}
              {planet.name === "Mars" && <Moon position={planet.position} scale={planet.scale} isPaused={isPaused} />}
            </Planet>
          ))}
          <AsteroidBelt value={value}/>
          {placedPlanets.map(({ planetIndex: placedPlanetIndex, position }) => (
            <PlacedPlanet
              key={planetData[placedPlanetIndex].name}
              planet={planetData[placedPlanetIndex]}
              position={position}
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
            maxDistance={800}
            minDistance={5}
            makeDefault
          />
          <CameraShake intensity={0.4} maxPitch={0.2} maxRoll={0.2} maxYaw={0.2}/>
          <DropController
            dropRequest={dropRequest}
            onDrop={handleSceneDrop}
          />
        </Canvas>
        <Hud
          planetIndex={planetIndex}
          currentPlanet={currentPlanet}
          handleNextPlanet={handleNextPlanet}
          handlePreviousPlanet={handlePreviousPlanet}
          handleReturnToSun={handleReturnToSun}
          handlePlanetSelect={handlePlanetSelect}
          isPaused={isPaused}
          playingGame={playingGame}
          nextPlanetName={
            planetOrder[nextPlanetOrderPosition] === undefined
              ? null
              : planetData[planetOrder[nextPlanetOrderPosition]].name
          }
          placedPlanets={placedPlanets}
          gameMessage={gameMessage}
          draggingPlanetIndex={draggingPlanetIndex}
          dragPosition={dragPosition}
          value={value}
          setValue={setValue}
          onStartDrag={handleDragStart}
          onToggleGame={handleToggleGame}
          onToggleMotion={() => setIsPaused((paused) => !paused)}
        />
        <SceneLoadingScreen />
    </div>
  );
}

export default App;
