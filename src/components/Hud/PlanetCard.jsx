import styles from './Hud.module.css'

export default function PlanetCard({ currentPlanet }) {
  return (
    <div
      className={styles.planetCard}
      style={{ display: currentPlanet.length === 0 ? "none" : "block" }}
    >
      <h3 className={styles.cardItem}>
        <span className={styles.yellow}>Name:</span>{" "}
        <span>{currentPlanet[0]?.name || "Neptune"}</span>
      </h3>
      <h3 className={styles.cardItem}>
        <span className={styles.yellow}>Mass:</span>{" "}
        <span>{currentPlanet[0]?.mass || 0.0537} Jupiter Masses</span>
        
      </h3>
      <h3 className={styles.cardItem}>
        <span className={styles.yellow}>Period:</span>{" "}
        <span>{currentPlanet[0]?.period || 59800}</span>
        
      </h3>
      <h3 className={styles.cardItem}>
        <span className={styles.yellow}>Semi Major Axis:</span>{" "}
        <span>{currentPlanet[0]?.semi_major_axis || 30.07} AU</span>
        
      </h3>
      <h3 className={styles.cardItem}>
        <span className={styles.yellow}>Temperature:</span>{" "}
        <span>{currentPlanet[0]?.temperature || 72} Kelvin</span>
        
      </h3>
      <h3 className={styles.cardItem}>
        <span className={styles.yellow}>Distance From Earth:</span>{" "}
        <span>{currentPlanet[0]?.distance_light_year || 0.000478} light-years</span>
        
      </h3>
    </div>
  );
}
