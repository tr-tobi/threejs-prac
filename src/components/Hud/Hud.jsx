import styles from "./Hud.module.css";
import PlanetCard from "./PlanetCard";
import PlanetSelect from "./planetSelect";
import { planetData } from "../../data";

//create a resources context


export default function Hud({
  planetIndex,
  currentPlanet,
  handleNextPlanet,
  handlePreviousPlanet,
  handleReturnToSun,
  handlePlanetSelect,
  isPaused,
  onToggleMotion,
  setPlayingGame,
  playingGame,
  draggingPlanetIndex,
  dragPosition,
  onStartDrag,
}) {

    const handleGameButton = () => {
      setPlayingGame(!playingGame);
      handleReturnToSun();
    }

  return (
    <>
      <div className={styles.overlay}>
        <h1 className={styles.title}>The Solar System</h1>
      </div>
      <PlanetCard currentPlanet={currentPlanet}/>
      <PlanetSelect
        onPlanetSelect={handlePlanetSelect}
        playingGame={playingGame}
        onStartDrag={onStartDrag}
      />
      {playingGame &&
        draggingPlanetIndex >= 0 &&
        dragPosition &&
        <div
          aria-hidden="true"
          className={styles.dragGhost}
          style={{ left: dragPosition.x, top: dragPosition.y }}
        >
          {planetData[draggingPlanetIndex].name}
        </div>}
      <div className={styles.planetNavigation}>
        <button
          onClick={handlePreviousPlanet}
          style={{ display: planetIndex === -1 ? "none" : "block" }}
        >
          Previous Planet
        </button>
        <button
          onClick={handleNextPlanet}
          style={{ display: planetIndex === -1 ? "none" : "block" }}
        >
          Next Planet
        </button>
      </div>
      <div className={styles.sunNavigation}>
        <button
          onClick={handleReturnToSun}
          style={{ display: planetIndex === -1 ? "none" : "block" }}
        >
          Return to Sun
        </button>
      </div>
      <div className={styles.simulationControl}>
        <button
          type="button"
          onClick={onToggleMotion}
          aria-pressed={isPaused}
        >
          {isPaused ? "Resume Planets" : "Pause Planets"}
        </button>
      </div>
      <div className={styles.playGame}>
        <button
          onClick={handleGameButton}
        >
          {playingGame ? "Quit Game" : "Start Game"}
        </button>
      </div>
    </>
  );
}
