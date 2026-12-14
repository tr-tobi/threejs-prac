import styles from './Hud.module.css';
import { planetData } from '../../data';

export default function PlanetSelect({ onPlanetSelect, playingGame, onStartDrag }) {
    return ( 
        <div className={styles.menuCard}>
            {planetData.map((planet, index) => (
                <div
                    key={planet.name}
                    className={styles.planetName}
                    onClick={() => {
                        if (!playingGame) onPlanetSelect(index);
                    }}
                    onPointerDown={(event) => {
                        if (playingGame) onStartDrag(index, event);
                    }}
                    style={{
                        cursor: playingGame ? "grab" : "pointer",
                        touchAction: playingGame ? "none" : "auto",
                    }}
                >
                    <p>{planet.name}</p>
                    <div className={styles.divider}></div>
                </div>
            ))}
        </div>
    )
}