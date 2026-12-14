import styles from './Hud.module.css';
import { planetData } from '../../data';

export default function PlanetSelect({ onPlanetSelect, playingGame }) {
    return ( 
        <div className={styles.menuCard}>
            {planetData.map((planet, index) => (
                <div key={index} className={styles.planetName} onClick={() => onPlanetSelect(index)} style={{cursor: playingGame ? "default" : "pointer"}}>
                    <p>{planet.name}</p>
                    <div className={styles.divider}></div>
                </div>
            ))}
        </div>
    )
}