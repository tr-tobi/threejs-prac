import styles from './Hud.module.css'

export default function PlanetCard({ currentPlanet }) {
  return (
    <div
      className={styles.planetCard}
      style={{ display: currentPlanet.length === 0 ? "none" : "block" }}
    >
      <h3>
        <span className={styles.yellow}>Name:</span>{" "}
        {currentPlanet[0]?.name || "Neptune"}
      </h3>
      <h3>
        <span className={styles.yellow}>Mass:</span>{" "}
        {currentPlanet[0]?.mass || 0.0537} Jupiter Masses
      </h3>
      <h3>
        <span className={styles.yellow}>Period:</span>{" "}
        {currentPlanet[0]?.period || 59800}
      </h3>
      <h3>
        <span className={styles.yellow}>Semi Major Axis:</span>{" "}
        {currentPlanet[0]?.semi_major_axis || 30.07} AU
      </h3>
      <h3>
        <span className={styles.yellow}>Temperature:</span>{" "}
        {currentPlanet[0]?.temperature || 72} Kelvin
      </h3>
      <h3>
        <span className={styles.yellow}>Distance From Earth:</span>{" "}
        {currentPlanet[0]?.distance_light_year || 0.000478} light-years
      </h3>
    </div>
  );
}
