import styles from "./LoadingScreen.module.css";

export default function LoadingScreen({
  errors,
  isVisible,
  loaded,
  progress,
  total,
}) {
  const percentage = Math.round(progress);
  const hasErrors = errors.length > 0;

  return (
    <div
      className={`${styles.screen} ${isVisible ? "" : styles.fadeOut}`}
      role="status"
      aria-live="polite"
      aria-label="Loading the solar system"
    >
      <section className={styles.card}>
        <div className={styles.illustration} aria-hidden="true">
          <span className={styles.orbit}>
            <span className={styles.planet} />
          </span>
          <span className={styles.sun} />
        </div>

        <p className={styles.kicker}>SOLAR SYSTEM SIMULATION</p>
        <h1 className={styles.title}>
          {hasErrors ? "Mission interrupted" : "Preparing the universe"}
        </h1>
        <p className={styles.message}>
          {hasErrors
            ? `${errors.length} scene asset${errors.length === 1 ? "" : "s"} failed to load. Try refreshing the page.`
            : "Aligning the planets and loading their textures"}
        </p>

        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-label="Scene loading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentage}
        >
          <span
            className={styles.progressFill}
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div className={styles.progressDetails}>
          <span>{hasErrors ? "CHECK ASSET CONNECTION" : "LOADING ASSETS"}</span>
          <span>
            {total > 0 ? `${loaded} / ${total}` : "INITIALIZING"}
            <span className={styles.percentage}> {percentage}%</span>
          </span>
        </div>
      </section>
    </div>
  );
}
