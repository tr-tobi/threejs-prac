import styles from "./Hud.module.css";
import PlanetCard from "./PlanetCard";
import PlanetSelect from "./planetSelect";
import { planetData } from "../../data";
import OrbitSpeedController from "./OrbitSpeedController";
import { useResources } from "../../useResources";

export default function Hud() {
  const {
    planetIndex,
    handleNextPlanet,
    handlePreviousPlanet,
    handleReturnToSun,
    isPaused,
    onToggleMotion,
    playingGame,
    nextPlanetName,
    placedPlanets,
    gameMessage,
    draggingPlanetIndex,
    dragPosition,
    handleToggleGame,
  } = useResources();
  const gameCompleted = playingGame && placedPlanets.length === planetData.length;

  return (
    <div className={styles.hud}>
      <header className={styles.header}>
        <h1 className={styles.title}>The Solar System</h1>
        {planetIndex !== -1 && (
          <div className={styles.sunNavigation}>
            <button onClick={handleReturnToSun}>Return to Sun</button>
          </div>
        )}
      </header>
      <div className={styles.content}>
        <PlanetSelect />
        <PlanetCard />
        {playingGame && (
          <div className={styles.gameStatus} aria-live="polite">
            <p>{placedPlanets.length} / {planetData.length} planets placed</p>
            <p>{gameMessage || (nextPlanetName ? `Place ${nextPlanetName}.` : "Complete!")}</p>
          </div>
        )}
      </div>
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
      <div className={styles.controls}>
        {planetIndex !== -1 && (
          <div className={styles.planetNavigation}>
            <button onClick={handlePreviousPlanet}>Previous Planet</button>
            <button onClick={handleNextPlanet}>Next Planet</button>
          </div>
        )}
        <div className={styles.actionControls}>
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
            <button onClick={handleToggleGame}>
              {playingGame ? "Quit Game" : "Start Game"}
            </button>
          </div>
          <OrbitSpeedController />
        </div>
      </div>
      {gameCompleted && (
        <div className={styles.completionOverlay}>
          <section
            aria-labelledby="completion-title"
            aria-modal="true"
            className={styles.completionCard}
            role="dialog"
          >
            <p className={styles.completionKicker}>Mission accomplished</p>
            <h2 className={styles.completionTitle} id="completion-title">
              Solar system complete!
            </h2>
            <p className={styles.completionMessage}>
              You placed every planet in its correct orbit. Great work!
            </p>
            <button autoFocus onClick={handleToggleGame} type="button">
              Return to Interactive System
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
